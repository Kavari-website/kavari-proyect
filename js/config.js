// KAVARI · Configuración (config.js)
// Este archivo contiene las credenciales de los servicios externos.
// 
// IMPORTANTE: Este archivo NO debe contener claves reales en producción.
// Copia este archivo a config.local.js y pon tus claves ahí.
// config.local.js está en .gitignore y no se sube a GitHub.
//
// Para desarrollo local, edita config.local.js con tus claves reales.

const KAVARI_CONFIG = {
  // Supabase
  supabase: {
    url: 'https://vfgktezlhbisayvntgvf.supabase.co',
    anonKey: 'sb_publishable_gPVSwuQILTfWjvpBUO6ZJg_O4q8qn7F',
  },
  // Gemini AI
  gemini: {
    apiKey: '', // Pon tu API key aquí o en config.local.js
    model: 'gemini-3-flash-preview',
  },
  // Botpress
  botpress: {
    configUrl: 'https://files.bpcontent.cloud/2026/08/28/15/20260828152119-R3AVOYXO.json',
  },
  // PagueloFacil (etapa 3)
  paguelofacil: {
    apiKey: '', // Pon tu API key aquí o en config.local.js
    merchantId: '', // Pon tu merchant ID aquí o en config.local.js
  },
  // Twilio (para SMS automático en SafeTrip)
  twilio: {
    accountSid: '', // Pon tu Account SID aquí o en config.local.js
    authToken: '', // Pon tu Auth Token aquí o en config.local.js
    phoneNumber: '', // Pon tu número de Twilio aquí o en config.local.js
  },
};

// Override with local config if available
if (typeof KAVARI_CONFIG_LOCAL !== 'undefined') {
  Object.keys(KAVARI_CONFIG_LOCAL).forEach(key => {
    if (KAVARI_CONFIG_LOCAL[key] && typeof KAVARI_CONFIG_LOCAL[key] === 'object') {
      KAVARI_CONFIG[key] = { ...KAVARI_CONFIG[key], ...KAVARI_CONFIG_LOCAL[key] };
    } else if (KAVARI_CONFIG_LOCAL[key]) {
      KAVARI_CONFIG[key] = KAVARI_CONFIG_LOCAL[key];
    }
  });
}

window.KavariConfig = KAVARI_CONFIG;
PYEOF