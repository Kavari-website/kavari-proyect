// KAVARI · Botpress Integration (botpress.js)
// Chat KARI con Botpress Webchat v3.7

const BOTPRESS_CONFIG_URL = (window.KavariConfig?.botpress?.configUrl) || 'https://files.bpcontent.cloud/2026/08/28/15/20260828152119-R3AVOYXO.json';
const BOTPRESS_SHAREABLE_URL = 'https://cdn.botpress.cloud/webchat/v3.7/shareable.html?configUrl=' + BOTPRESS_CONFIG_URL;

// === EMBED BOTPRESS WEBCHAT ===
function initBotpress() {
  // Method 1: Use Botpress webchat script (recommended for production)
  // Add this to HTML: <script src="https://cdn.botpress.cloud/webchat/v3.6/inject.js"></script>
  // Then call: window.botpressWebChat.init({ ... })

  // Method 2: Use shareable URL in iframe (simpler, works immediately)
  // We'll use this for the demo

  console.log('Botpress configured:', BOTPRESS_SHAREABLE_URL);
}

// === OPEN BOTPRESS CHAT ===
function openBotpressChat() {
  // Open in a new window/tab
  window.open(BOTPRESS_SHAREABLE_URL, '_blank', 'width=400,height=600');
}

// === EMBED AS IFRAME ===
function embedBotpressIframe(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `<iframe src="${BOTPRESS_SHAREABLE_URL}" width="100%" height="500" frameborder="0" style="border-radius:12px;"></iframe>`;
}

// === KARI MESSAGE HANDLER ===
// Detects emergency words and responds accordingly
function handleKariMessage(msg) {
  const lower = msg.toLowerCase();
  const emergencyWords = ['robo', 'herido', 'policía', 'ayuda', 'emergencia', '911', 'robaron', 'accidente', 'asalto', 'secuestro'];
  const isEmergency = emergencyWords.some(w => lower.includes(w));

  if (isEmergency) {
    return {
      text: 'En caso de emergencia, llama al 911 inmediatamente. También puedes usar SafeTrip para compartir tu ubicación.',
      actions: [
        { label: 'Llamar al 911', action: () => { window.location.href = 'tel:911'; } },
        { label: 'Abrir SafeTrip', action: () => { window.location.href = 'emergencia.html'; } },
      ],
    };
  }

  // Tour/guide related
  if (lower.includes('guía') || lower.includes('tour')) {
    return {
      text: 'Te recomiendo estos tours mejor calificados: Ruta del café (4.9★) y Sabores de Panamá (4.8★). ¿Quieres ver más?',
      actions: [
        { label: 'Ver tours', action: () => { window.location.href = 'tours.html'; } },
      ],
    };
  }

  // Food related
  if (lower.includes('comida') || lower.includes('comer') || lower.includes('restaurante')) {
    return {
      text: 'Puedo ayudarte a encontrar restaurantes y comida típica. ¿Quieres ver los servicios de comida en Panamá?',
      actions: [
        { label: 'Ver servicios', action: () => { window.location.href = 'servicios.html'; } },
        { label: 'Ver traductor', action: () => { window.location.href = 'traductor.html'; } },
      ],
    };
  }

  // Transport related
  if (lower.includes('taxi') || lower.includes('bus') || lower.includes('transporte') || lower.includes('metro')) {
    return {
      text: 'Un taxi en la ciudad cuesta aprox. 3-6 USD. También puedes usar el Metro de Panamá. ¿Quieres ver los servicios de transporte?',
      actions: [
        { label: 'Ver servicios', action: () => { window.location.href = 'servicios.html'; } },
      ],
    };
  }

  // Default
  return {
    text: 'No entendí tu pregunta. Puedo ayudarte con: ¿qué hago hoy?, ¿cómo llego al Casco Antiguo?, ¿cuánto cuesta un taxi?, ¿dónde como? o escribe EMERGENCIA.',
    actions: [],
  };
}

// === EXPORT ===
window.KavariBotpress = {
  initBotpress, openBotpressChat, embedBotpressIframe, handleKariMessage,
  BOTPRESS_SHAREABLE_URL, BOTPRESS_CONFIG_URL,
};