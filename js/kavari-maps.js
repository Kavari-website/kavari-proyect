// KAVARI · Mapas compartidos (kavari-maps.js)
// Usa Leaflet + OpenStreetMap (gratuito, sin API key)
// Funciones: initMap, addMarkers, showDangerZones, watchLocation, shareLocation

// === MAP INITIALIZATION ===
function kavariInitMap(containerId, center, zoom) {
  if (typeof L === 'undefined') {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = '<div class="flex items-center justify-center h-full text-muted text-sm">El mapa requiere conexión (Leaflet no cargó)</div>';
    return null;
  }
  const c = center || { lat: 8.9824, lng: -79.5199 };
  const z = zoom || 13;
  const map = L.map(containerId, { zoomControl: true, attributionControl: true }).setView([c.lat, c.lng], z);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap © CARTO',
    maxZoom: 19,
    subdomains: 'abcd',
  }).addTo(map);
  return map;
}

// === MARKERS ===
function kavariAddMarker(map, lat, lng, label, color, icon) {
  if (!map) return null;
  const marker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: '',
      html: `<div style="background:${color || '#1E6FB8'};width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 0 6px rgba(0,0,0,0.4);"></div>`,
    })
  }).addTo(map);
  if (label) marker.bindPopup(label);
  return marker;
}

function kavariAddNumberedMarker(map, lat, lng, number, color) {
  if (!map) return null;
  const marker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: '',
      html: `<div style="background:${color || '#1E6FB8'};width:24px;height:24px;border-radius:50%;border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;color:white;box-shadow:0 0 6px rgba(0,0,0,0.4);">${number}</div>`,
    })
  }).addTo(map);
  return marker;
}

// === DANGER ZONES ===
const ZONAS_PELIGROSAS = [
  { id: 1, nombre: 'Zona de riesgo - Calidonia', lat: 8.9650, lng: -79.5280, radio: 0.5, nivel: 'medio', desc: 'Zona con reportes de robos nocturnos. Evitar caminar solo después de las 22:00.' },
  { id: 2, nombre: 'Zona de riesgo - El Chorrillo', lat: 8.9480, lng: -79.5400, radio: 0.8, nivel: 'alto', desc: 'Zona con alto índice de delincuencia. Se recomienda no visitar sin guía local.' },
  { id: 3, nombre: 'Zona de riesgo - Curundú', lat: 8.9700, lng: -79.5450, radio: 0.6, nivel: 'medio', desc: 'Precaución en horas nocturnas. Mantenerse en zonas iluminadas.' },
];

function kavariShowDangerZones(map, show) {
  if (!map) return [];
  const circles = [];
  if (!show) return circles;
  ZONAS_PELIGROSAS.forEach(z => {
    const color = z.nivel === 'alto' ? '#E5484D' : z.nivel === 'medio' ? '#F97316' : '#FBBF24';
    const circle = L.circle([z.lat, z.lng], {
      radius: z.radio * 1000,
      color: color,
      fillColor: color,
      fillOpacity: 0.15,
      weight: 2,
    }).addTo(map);
    circle.bindPopup(`<div style="color:#fff;"><strong>${z.nombre}</strong><br><span style="font-size:12px;color:#94A3B8;">${z.desc}</span><br><span style="font-size:11px;color:${color};font-weight:bold;">Nivel: ${z.nivel}</span></div>`);
    circles.push(circle);
  });
  return circles;
}

// === REAL-TIME LOCATION SHARING ===
let _watchId = null;
let _locationTimer = null;
let _locationCallbacks = [];

function kavariStartLocationSharing(intervalMinutes, onLocation, onTimeout) {
  if (!navigator.geolocation) {
    console.warn('Geolocation not supported');
    return false;
  }

  // Clear any existing watch
  kavariStopLocationSharing();

  _watchId = navigator.geolocation.watchPosition(
    (pos) => {
      const loc = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: Math.round(pos.coords.accuracy),
        timestamp: new Date().toISOString(),
      };
      _locationCallbacks.forEach(cb => cb(loc));
      if (onLocation) onLocation(loc);
    },
    (err) => {
      console.warn('Location error:', err.message);
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
  );

  // Set timeout for auto-alert
  if (intervalMinutes > 0) {
    _locationTimer = setTimeout(() => {
      if (onTimeout) onTimeout();
      kavariStopLocationSharing();
    }, intervalMinutes * 60 * 1000);
  }

  return true;
}

function kavariStopLocationSharing() {
  if (_watchId !== null) {
    navigator.geolocation.clearWatch(_watchId);
    _watchId = null;
  }
  if (_locationTimer) {
    clearTimeout(_locationTimer);
    _locationTimer = null;
  }
}

function kavariOnLocation(callback) {
  _locationCallbacks.push(callback);
  return () => {
    _locationCallbacks = _locationCallbacks.filter(cb => cb !== callback);
  };
}

// === SHARE LOCATION MESSAGE ===
function kavariBuildLocationMessage(loc, hospedaje) {
  if (loc) {
    const mapsUrl = `https://maps.google.com/?q=${loc.lat},${loc.lng}`;
    return `Necesito ayuda. Esta es mi ubicación: ${mapsUrl} (precisión aprox. ${loc.accuracy} m). Enviado desde KAVARI.`;
  }
  if (hospedaje) {
    return `Necesito ayuda. Mi hospedaje es: ${hospedaje.nombre}, ${hospedaje.direccion}. Enviado desde KAVARI.`;
  }
  return 'Necesito ayuda. Enviado desde KAVARI.';
}

function kavariShareWhatsApp(msg, phone) {
  const num = phone ? phone.replace(/[^0-9]/g, '') : '';
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let url;
  if (isMobile) {
    // On mobile, try to open WhatsApp app directly
    url = num ? `whatsapp://send?phone=${num}&text=${encodeURIComponent(msg)}` : `whatsapp://send?text=${encodeURIComponent(msg)}`;
  } else {
    // On desktop, use web
    url = num ? `https://web.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(msg)}` : `https://web.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
  }
  const win = window.open(url, '_blank');
  // Fallback if popup blocked
  if (!win) {
    window.location.href = url;
  }
}

function kavariShareSMS(msg, phone) {
  const num = phone ? phone.replace(/[^0-9]/g, '') : '';
  const url = num ? `sms:${num}?body=${encodeURIComponent(msg)}` : `sms:?body=${encodeURIComponent(msg)}`;
  window.location.href = url;
}

// === HAVERSINE ===
function kavariHaversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// === EXPORT ===
window.KavariMaps = {
  initMap: kavariInitMap,
  addMarker: kavariAddMarker,
  addNumberedMarker: kavariAddNumberedMarker,
  showDangerZones: kavariShowDangerZones,
  startLocationSharing: kavariStartLocationSharing,
  stopLocationSharing: kavariStopLocationSharing,
  onLocation: kavariOnLocation,
  buildLocationMessage: kavariBuildLocationMessage,
  shareWhatsApp: kavariShareWhatsApp,
  shareSMS: kavariShareSMS,
  haversineKm: kavariHaversineKm,
  ZONAS_PELIGROSAS,
};
