// supabase/functions/generate-itinerary/index.ts
// Edge Function para generar itinerarios con Gemini AI
// La clave de Gemini se configura como secret: supabase secrets set GEMINI_API_KEY=...

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { dias, presupuestoDiario, estilo, intereses, pais } = await req.json();

    if (!dias || !presupuestoDiario) {
      return new Response(JSON.stringify({ error: 'Faltan parámetros: dias, presupuestoDiario' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'GEMINI_API_KEY no configurada en el servidor' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = `Genera un itinerario de ${dias} días para ${pais || 'Panamá'}.
Presupuesto diario: $${presupuestoDiario} USD por persona.
Estilo de viaje: ${estilo} (tranquilo/normal/intenso).
Intereses: ${(intereses || ['cultura', 'gastronomia']).join(', ')}.

Devuelve SOLO un JSON válido (sin markdown, sin explicaciones) con esta estructura:
{
  "dias": [
    {
      "numero": 1,
      "titulo": "Título del día",
      "actividades": [
        {
          "hora": "08:30",
          "titulo": "Nombre de la actividad",
          "lugar": "Lugar en ${pais || 'Panamá'}",
          "categoria": "comida|actividades|transporte|compras",
          "precioEstimado": 10,
          "aproximado": true,
          "lat": 8.9824,
          "lng": -79.5199,
          "descripcion": "Breve descripción"
        }
      ]
    }
  ]
}

Reglas:
- Solo usa lugares REALES de ${pais || 'Panamá'}.
- Las actividades deben tener horarios realistas.
- Los precios deben ser realistas para ${pais || 'Panamá'}.
- Incluye desayuno, almuerzo y cena en días de estilo intenso/normal.
- En estilo tranquilo, máximo 3 actividades por día.
- En estilo intenso, hasta 5 actividades por día.
- Las coordenadas deben ser aproximadas pero realistas.
- No inventes lugares que no existan.
- El total estimado del día no debe superar el presupuesto diario.`;

    const response = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error:', err);
      return new Response(JSON.stringify({ error: 'Error al generar itinerario. Intenta de nuevo.' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return new Response(JSON.stringify({ error: 'No se recibió respuesta de la IA.' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Parse JSON (remove markdown if present)
    let jsonStr = text.trim();
    if (jsonStr.startsWith('```json')) jsonStr = jsonStr.slice(7);
    if (jsonStr.startsWith('```')) jsonStr = jsonStr.slice(3);
    if (jsonStr.endsWith('```')) jsonStr = jsonStr.slice(0, -3);
    jsonStr = jsonStr.trim();

    const parsed = JSON.parse(jsonStr);

    return new Response(JSON.stringify({ data: parsed, error: null }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (e) {
    console.error('Edge Function error:', e);
    return new Response(JSON.stringify({ error: 'No se pudo conectar con la IA. Verifica tu conexión.' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
PYEOF
echo "Edge Function written"