// supabase/functions/paguelofacil-payment/index.ts
// Edge Function para integrar PagueloFacil (pagos en Panamá)
// La API key se configura como secret: supabase secrets set PAGUELOFACIL_API_KEY=...
// supabase secrets set PAGUELOFACIL_MERCHANT_ID=...

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const PAGUELOFACIL_API_KEY = Deno.env.get('PAGUELOFACIL_API_KEY');
const PAGUELOFACIL_MERCHANT_ID = Deno.env.get('PAGUELOFACIL_MERCHANT_ID');
const PAGUELOFACIL_BASE_URL = 'https://secure.paguelofacil.com';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname;

  try {
    // === CREATE PAYMENT LINK ===
    if (path.endsWith('/create-payment') && req.method === 'POST') {
      const { monto, descripcion, reservaId, usuarioId } = await req.json();

      if (!monto || !descripcion) {
        return new Response(JSON.stringify({ error: 'Faltan parámetros: monto, descripcion' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (!PAGUELOFACIL_API_KEY || !PAGUELOFACIL_MERCHANT_ID) {
        return new Response(JSON.stringify({ error: 'PagueloFacil no configurado en el servidor' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Create payment with PagueloFacil
      const paymentResponse = await fetch(`${PAGUELOFACIL_BASE_URL}/api/v1/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PAGUELOFACIL_API_KEY}`,
        },
        body: JSON.stringify({
          merchantId: PAGUELOFACIL_MERCHANT_ID,
          amount: monto,
          description: descripcion,
          currency: 'USD',
          returnUrl: `${Deno.env.get('SUPABASE_URL')}/functions/v1/paguelofacil-payment/callback?reservaId=${reservaId}`,
          cancelUrl: `${Deno.env.get('SITE_URL') || 'https://kavari.app'}/tours.html?payment=cancelled`,
          metadata: { reservaId, usuarioId },
        }),
      });

      const paymentData = await paymentResponse.json();

      if (!paymentResponse.ok) {
        console.error('PagueloFacil error:', paymentData);
        return new Response(JSON.stringify({ error: 'Error al crear el pago' }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Store payment reference in Supabase
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
      );

      await supabase.from('pagos').insert({
        reserva_id: reservaId,
        usuario_id: usuarioId,
        monto: monto,
        estado: 'pendiente',
        referencia: paymentData.reference || paymentData.id,
        created_at: new Date().toISOString(),
      });

      return new Response(JSON.stringify({
        paymentUrl: paymentData.paymentUrl || paymentData.url,
        reference: paymentData.reference || paymentData.id,
        error: null,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // === WEBHOOK CALLBACK (from PagueloFacil) ===
    if (path.endsWith('/callback') && req.method === 'GET') {
      const reservaId = url.searchParams.get('reservaId');
      const status = url.searchParams.get('status');
      const reference = url.searchParams.get('reference');

      const supabase = createClient(
        Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
      );

      if (status === 'approved' || status === 'success') {
        // Update payment status
        await supabase.from('pagos').update({ estado: 'aprobado' }).eq('referencia', reference);

        // Update reservation status
        if (reservaId) {
          await supabase.from('reservas').update({ estado: 'proxima' }).eq('id', reservaId);
        }

        // Redirect to success page
        return new Response(null, {
          status: 302,
          headers: { 'Location': `${Deno.env.get('SITE_URL') || 'https://kavari.app'}/reservas.html?payment=success` },
        });
      } else {
        // Payment failed or cancelled
        await supabase.from('pagos').update({ estado: 'fallido' }).eq('referencia', reference);
        return new Response(null, {
          status: 302,
          headers: { 'Location': `${Deno.env.get('SITE_URL') || 'https://kavari.app'}/tours.html?payment=failed` },
        });
      }
    }

    // === WEBHOOK (POST from PagueloFacil) ===
    if (path.endsWith('/webhook') && req.method === 'POST') {
      const body = await req.json();
      const { reference, status, amount } = body;

      const supabase = createClient(
        Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
      );

      // Verify payment with PagueloFacil
      const verifyResponse = await fetch(`${PAGUELOFACIL_BASE_URL}/api/v1/payments/${reference}`, {
        headers: { 'Authorization': `Bearer ${PAGUELOFACIL_API_KEY}` },
      });
      const verifyData = await verifyResponse.json();

      if (verifyData.status === 'approved') {
        await supabase.from('pagos').update({ estado: 'aprobado' }).eq('referencia', reference);
        // Find reservation by payment reference
        const { data: pago } = await supabase.from('pagos').select('reserva_id').eq('referencia', reference).single();
        if (pago?.reserva_id) {
          await supabase.from('reservas').update({ estado: 'proxima' }).eq('id', pago.reserva_id);
        }
      }

      return new Response(JSON.stringify({ received: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Endpoint no encontrado' }), {
      status: 404,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (e) {
    console.error('Edge Function error:', e);
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
PYEOF
echo "paguelofacil Edge Function written"