// KAVARI · Datos compartidos y funciones de cálculo
// Clave de almacenamiento: "kavari"
// Usado por itinerario.html y presupuesto.html

function getKavariKey() {
  if (window.KavariStore && window.KavariStore.getStoreKey) {
    return window.KavariStore.getStoreKey();
  }
  return 'kavari';
}
const KAVARI_KEY = 'kavari'; // fallback

function defaultData() {
  return {
    pais: 'Panamá',
    inicio: '2026-12-12',
    fin: '2026-12-16',
    totalDias: 5,
    diaHoy: 2,
    presupuestoTotal: 500,
    monedaUsuario: 'COP',
    tasaCambio: 4100,
    dias: [
      { numero: 1, fecha: '2026-12-12', titulo: 'Llegada y primer contacto', clima: { temp: 30, condicion: 'Soleado' } },
      { numero: 2, fecha: '2026-12-13', titulo: 'Casco Antiguo y Cinta Costera', clima: { temp: 31, condicion: 'Soleado' } },
      { numero: 3, fecha: '2026-12-14', titulo: 'Canal y Amador', clima: { temp: 29, condicion: 'Parcialmente nublado' } },
      { numero: 4, fecha: '2026-12-15', titulo: 'San Blas', clima: { temp: 32, condicion: 'Soleado' } },
      { numero: 5, fecha: '2026-12-16', titulo: 'Último día y compras', clima: { temp: 30, condicion: 'Soleado' } },
    ],
    actividades: [
      // Día 1
      { id: 1, dia: 1, hora: '10:00', titulo: 'Llegada al aeropuerto Tocumen', lugar: 'Tocumen (PTY)', categoria: 'transporte', precioEstimado: 0, aproximado: false, lat: 9.0714, lng: -79.3835, foto: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80', completada: true, gastoId: null },
      { id: 2, dia: 1, hora: '12:00', titulo: 'Traslado al hotel', lugar: 'Ciudad de Panamá', categoria: 'transporte', precioEstimado: 30, aproximado: true, lat: 8.9824, lng: -79.5199, foto: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&q=80', completada: true, gastoId: null },
      { id: 3, dia: 1, hora: '14:00', titulo: 'Almuerzo de bienvenida', lugar: 'Casco Antiguo', categoria: 'comida', precioEstimado: 20, aproximado: true, lat: 8.9518, lng: -79.5342, foto: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80', completada: true, gastoId: null },
      { id: 4, dia: 1, hora: '16:00', titulo: 'Paseo por Cinta Costera', lugar: 'Ciudad de Panamá', categoria: 'actividades', precioEstimado: 0, aproximado: false, lat: 8.9720, lng: -79.5100, foto: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80', completada: true, gastoId: null },
      { id: 5, dia: 1, hora: '19:00', titulo: 'Cena en el Casco', lugar: 'Casco Antiguo', categoria: 'comida', precioEstimado: 40, aproximado: true, lat: 8.9518, lng: -79.5342, foto: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', completada: true, gastoId: null },
      // Día 2 (hoy)
      { id: 6, dia: 2, hora: '08:30', titulo: 'Desayuno típico', lugar: 'Ciudad de Panamá', categoria: 'comida', precioEstimado: 10, aproximado: true, lat: 8.9824, lng: -79.5199, foto: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', completada: true, gastoId: null },
      { id: 7, dia: 2, hora: '10:00', titulo: 'Paseo por Casco Antiguo', lugar: 'Casco Antiguo', categoria: 'actividades', precioEstimado: 0, aproximado: false, lat: 8.9518, lng: -79.5342, foto: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=600&q=80', completada: false, gastoId: null },
      { id: 8, dia: 2, hora: '13:00', titulo: 'Almuerzo de mariscos', lugar: 'Ciudad de Panamá', categoria: 'comida', precioEstimado: 15, aproximado: true, lat: 8.9650, lng: -79.5280, foto: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80', completada: false, gastoId: null },
      { id: 9, dia: 2, hora: '16:30', titulo: 'Cinta Costera', lugar: 'Ciudad de Panamá', categoria: 'actividades', precioEstimado: 0, aproximado: false, lat: 8.9720, lng: -79.5100, foto: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80', completada: false, gastoId: null },
      // Día 3
      { id: 10, dia: 3, hora: '09:00', titulo: 'Visita al Canal de Panamá', lugar: 'Miraflores', categoria: 'actividades', precioEstimado: 15, aproximado: false, lat: 9.0183, lng: -79.5936, foto: 'https://images.unsplash.com/photo-1580974852861-c38b7e7d5c5e?w=400&q=80', completada: false, gastoId: null },
      { id: 11, dia: 3, hora: '12:00', titulo: 'Almuerzo en Amador', lugar: 'Calzada de Amador', categoria: 'comida', precioEstimado: 25, aproximado: true, lat: 8.9280, lng: -79.5450, foto: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', completada: false, gastoId: null },
      { id: 12, dia: 3, hora: '15:00', titulo: 'Bicicleta en Amador', lugar: 'Calzada de Amador', categoria: 'actividades', precioEstimado: 10, aproximado: true, lat: 8.9280, lng: -79.5450, foto: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80', completada: false, gastoId: null },
      { id: 13, dia: 3, hora: '18:00', titulo: 'Cena con vista', lugar: 'Ciudad de Panamá', categoria: 'comida', precioEstimado: 40, aproximado: true, lat: 8.9824, lng: -79.5199, foto: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80', completada: false, gastoId: null },
      // Día 4
      { id: 14, dia: 4, hora: '06:00', titulo: 'Excursión a San Blas', lugar: 'Guna Yala', categoria: 'actividades', precioEstimado: 80, aproximado: true, lat: 9.5, lng: -78.9, foto: 'https://images.unsplash.com/photo-1559128010-7c1ad6e5d4c3?w=600&q=80', completada: false, gastoId: null },
      { id: 15, dia: 4, hora: '12:00', titulo: 'Almuerzo en la isla', lugar: 'Guna Yala', categoria: 'comida', precioEstimado: 10, aproximado: true, lat: 9.5, lng: -78.9, foto: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', completada: false, gastoId: null },
      // Día 5
      { id: 16, dia: 5, hora: '09:00', titulo: 'Compras de souvenirs', lugar: 'Casco Antiguo', categoria: 'compras', precioEstimado: 30, aproximado: true, lat: 8.9518, lng: -79.5342, foto: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80', completada: false, gastoId: null },
      { id: 17, dia: 5, hora: '12:00', titulo: 'Último almuerzo', lugar: 'Ciudad de Panamá', categoria: 'comida', precioEstimado: 20, aproximado: true, lat: 8.9824, lng: -79.5199, foto: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', completada: false, gastoId: null },
      { id: 18, dia: 5, hora: '15:00', titulo: 'Traslado al aeropuerto', lugar: 'Tocumen (PTY)', categoria: 'transporte', precioEstimado: 30, aproximado: true, lat: 9.0714, lng: -79.3835, foto: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80', completada: false, gastoId: null },
      { id: 19, dia: 5, hora: '18:00', titulo: 'Vuelo de regreso', lugar: 'Tocumen (PTY)', categoria: 'transporte', precioEstimado: 0, aproximado: false, lat: 9.0714, lng: -79.3835, foto: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80', completada: false, gastoId: null },
    ],
    gastos: [
      // Día 1
      { id: 101, dia: 1, fecha: '2026-12-12', descripcion: 'Traslado al hotel', categoria: 'transporte', monto: 35, origen: 'itinerario', actividadId: 2 },
      { id: 102, dia: 1, fecha: '2026-12-12', descripcion: 'Almuerzo de bienvenida', categoria: 'comida', monto: 22, origen: 'itinerario', actividadId: 3 },
      { id: 103, dia: 1, fecha: '2026-12-12', descripcion: 'Cena en el Casco', categoria: 'comida', monto: 37, origen: 'itinerario', actividadId: 5 },
      // Día 2 (hoy)
      { id: 104, dia: 2, fecha: '2026-12-13', descripcion: 'Desayuno típico', categoria: 'comida', monto: 10, origen: 'itinerario', actividadId: 6 },
      { id: 105, dia: 2, fecha: '2026-12-13', descripcion: 'Almuerzo de mariscos', categoria: 'comida', monto: 15, origen: 'itinerario', actividadId: 8 },
      { id: 106, dia: 2, fecha: '2026-12-13', descripcion: 'Taxi al Casco Antiguo', categoria: 'transporte', monto: 6, origen: 'manual', actividadId: null },
    ],
    nextGastoId: 200,
    nextActId: 20,
  };
}

// === STORAGE ===
function loadData() {
  try {
    const key = getKavariKey();
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Validate data integrity
      if (parsed && typeof parsed === 'object') {
        // Fix corrupted gastos
        if (Array.isArray(parsed.gastos)) {
          parsed.gastos = parsed.gastos.filter(g => 
            g && typeof g === 'object' && 
            typeof g.monto === 'number' && isFinite(g.monto) && g.monto >= 0 &&
            typeof g.dia === 'number' && g.dia > 0
          );
        } else {
          parsed.gastos = [];
        }
        // Fix corrupted actividades
        if (Array.isArray(parsed.actividades)) {
          parsed.actividades = parsed.actividades.filter(a => 
            a && typeof a === 'object' && typeof a.dia === 'number' && a.dia > 0
          );
        } else {
          parsed.actividades = [];
        }
        // Fix presupuestoTotal
        if (typeof parsed.presupuestoTotal !== 'number' || !isFinite(parsed.presupuestoTotal) || parsed.presupuestoTotal < 0) {
          parsed.presupuestoTotal = 500;
        }
        // Fix totalDias
        if (typeof parsed.totalDias !== 'number' || !isFinite(parsed.totalDias) || parsed.totalDias < 1) {
          parsed.totalDias = 5;
        }
        // Fix diaHoy
        if (typeof parsed.diaHoy !== 'number' || parsed.diaHoy < 1 || parsed.diaHoy > parsed.totalDias) {
          parsed.diaHoy = 2;
        }
        return parsed;
      }
    }
  } catch (e) {}
  const d = defaultData();
  // Link gastoId in actividades
  linkGastos(d);
  saveData(d);
  return d;
}

function linkGastos(data) {
  data.actividades.forEach(a => { a.gastoId = null; });
  data.gastos.forEach(g => {
    if (g.actividadId) {
      const act = data.actividades.find(a => a.id === g.actividadId);
      if (act) act.gastoId = g.id;
    }
  });
}

function saveData(data) {
  const key = getKavariKey();
  localStorage.setItem(key, JSON.stringify(data));
  // Dispatch event for same-tab sync
  window.dispatchEvent(new CustomEvent('kavari-update', { detail: data }));
}

function resetData() {
  const key = getKavariKey();
  localStorage.removeItem(key);
  return loadData();
}

// === CALCULATION FUNCTIONS ===
function estimadoDelDia(data, dia) {
  return data.actividades.filter(a => a.dia === dia).reduce((s, a) => s + (a.precioEstimado || 0), 0);
}

function registradoDelDia(data, dia) {
  return data.gastos.filter(g => g.dia === dia).reduce((s, g) => s + (g.monto || 0), 0);
}

function totalGastado(data) {
  if (!data || !Array.isArray(data.gastos)) return 0;
  return data.gastos.reduce((s, g) => {
    const monto = (typeof g.monto === 'number' && isFinite(g.monto)) ? g.monto : 0;
    return s + monto;
  }, 0);
}

function disponible(data) {
  const gastado = totalGastado(data);
  const disponible = data.presupuestoTotal - gastado;
  return Math.max(0, disponible);
}

function limiteDiario(data) {
  return Math.round((data.presupuestoTotal / data.totalDias) * 100) / 100;
}

function diasRestantes(data) {
  // Days from today to end, including today
  return data.totalDias - data.diaHoy + 1;
}

function promedioDisponiblePorDia(data) {
  return disponible(data) / diasRestantes(data);
}

function porCategoria(data, dia, tipo, modo) {
  // modo: 'estimado' or 'registrado'
  if (modo === 'estimado') {
    return data.actividades.filter(a => a.dia === dia && a.categoria === tipo).reduce((s, a) => s + (a.precioEstimado || 0), 0);
  } else {
    return data.gastos.filter(g => g.dia === dia && g.categoria === tipo).reduce((s, g) => s + (g.monto || 0), 0);
  }
}

function aMonedaUsuario(usd, data) {
  const converted = usd * data.tasaCambio;
  return converted.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).replace(/,/g, '.');
}

function porCategoriaTotal(data, tipo, modo) {
  if (modo === 'estimado') {
    return data.actividades.filter(a => a.categoria === tipo).reduce((s, a) => s + (a.precioEstimado || 0), 0);
  } else {
    return data.gastos.filter(g => g.categoria === tipo).reduce((s, g) => s + (g.monto || 0), 0);
  }
}

function estimadoTotal(data) {
  return data.actividades.reduce((s, a) => s + (a.precioEstimado || 0), 0);
}

function gastosFueraDelPlan(data, dia) {
  return data.gastos.filter(g => g.dia === dia && g.origen === 'manual');
}

// === SYNC HELPERS ===
function onKavariUpdate(callback) {
  window.addEventListener('kavari-update', (e) => callback(e.detail));
  window.addEventListener('storage', (e) => {
    if (e.key === KAVARI_KEY && e.newValue) {
      try { callback(JSON.parse(e.newValue)); } catch (ex) {}
    }
  });
}

// === EXPORT ===
window.KavariData = {
  loadData, saveData, resetData, defaultData, linkGastos,
  estimadoDelDia, registradoDelDia, totalGastado, disponible,
  limiteDiario, diasRestantes, promedioDisponiblePorDia,
  porCategoria, porCategoriaTotal, aMonedaUsuario, estimadoTotal,
  gastosFueraDelPlan, onKavariUpdate,
};