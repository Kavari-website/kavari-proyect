// KAVARI · Gemini AI Integration (gemini.js)
// API Key para generación de itinerarios con IA
// En producción, la clave se configura como secret en Supabase Edge Function.

const GEMINI_API_KEY = (window.KavariConfig?.gemini?.apiKey) || '';
const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';
const SUPABASE_EDGE_URL = 'https://vfgktezlhbisayvntgvf.supabase.co/functions/v1/generate-itinerary';

async function generarItinerarioIA(params) {
  const { dias, presupuestoDiario, estilo, intereses, pais } = params;

  // 1. Try Edge Function first (secure, key on server)
  try {
    const sb = (typeof KavariSupabase !== 'undefined') ? KavariSupabase.getSupabase() : null;
    const headers = { 'Content-Type': 'application/json' };
    if (sb) {
      const session = await KavariSupabase.getSession();
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
    }
    const response = await fetch(SUPABASE_EDGE_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });
    if (response.ok) {
      const data = await response.json();
      if (data.data) return { data: data.data, error: null };
      if (data.error) return { error: data.error };
    }
  } catch (e) {
    console.warn('Edge Function not available, falling back to direct API:', e.message);
  }

  // 2. Fallback: direct API call (demo only, key exposed in client)
  const prompt = `Genera un itinerario de ${dias} días para ${pais || 'Panamá'}.\nUbicación actual del usuario: ${params.lat ? params.lat + ', ' + params.lng : 'no disponible'}.\nSi hay ubicación, prioriza actividades cercanas.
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
- Las actividades deben tener horarios realistas (mañana, tarde, noche).
- Los precios deben ser realistas para ${pais || 'Panamá'}.
- Incluye desayuno, almuerzo y cena en días de estilo intenso/normal.
- En estilo tranquilo, máximo 3 actividades por día.
- En estilo intenso, hasta 5 actividades por día.
- Las coordenadas deben ser aproximadas pero realistas.
- No inventes lugares que no existan.
- El total estimado del día no debe superar el presupuesto diario.`;

  try {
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
      return { error: 'Error al generar itinerario. Intenta de nuevo.' };
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return { error: 'No se recibió respuesta de la IA.' };
    }

    let jsonStr = text.trim();
    if (jsonStr.startsWith('```json')) jsonStr = jsonStr.slice(7);
    if (jsonStr.startsWith('```')) jsonStr = jsonStr.slice(3);
    if (jsonStr.endsWith('```')) jsonStr = jsonStr.slice(0, -3);
    jsonStr = jsonStr.trim();

    const parsed = JSON.parse(jsonStr);
    return { data: parsed, error: null };

  } catch (e) {
    console.error('Gemini error:', e);
    return { error: 'No se pudo conectar con la IA. Verifica tu conexión.' };
  }
}

// === EDGE FUNCTION CODE (para desplegar en Supabase) ===
// Archivo: supabase/functions/generate-itinerary/index.ts
// Desplegar con: supabase functions deploy generate-itinerary
// Configurar secret: supabase secrets set GEMINI_API_KEY=tu_api_key_aqui

// === EXPORT ===
window.KavariGemini = {
  generarItinerarioIA,
  GEMINI_API_KEY,
  SUPABASE_EDGE_URL,
};