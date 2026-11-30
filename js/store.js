// KAVARI · Store global (store.js)
// Una sola fuente de verdad para todos los ajustes del sitio.
// Clave de localStorage: "kavari"
// Eventos: "kavari:cambio" (en la misma pestaña), "storage" (entre pestañas)
// Supabase: sincronización con base de datos real cuando hay conexión

const KAVARI_STORE_KEY = 'kavari';
let _currentUserId = null;

function getStoreKey() {
  return _currentUserId ? `kavari_${_currentUserId}` : KAVARI_STORE_KEY;
}

function setCurrentUser(userId) {
  _currentUserId = userId;
  _state = null; // Force reload
}

function clearCurrentUser() {
  _currentUserId = null;
  _state = null;
}

const DEFAULT_STORE = {
  perfil: { nombre: 'Rafael', correo: 'rafael@kavari.com', nacionalidad: 'Colombia', avatar: 'iniciales' },
  viaje: { pais: 'Panamá', fechaInicio: '2026-12-12', fechaFin: '2026-12-16', presupuestoTotal: 500, hospedaje: { nombre: 'Hostal Casco Antiguo', direccion: 'Calle 9 Este, Casco Antiguo', lat: 8.9518, lng: -79.5342 } },
  moneda: { codigo: 'USD', tasa: 4100, modoTasa: 'automatica', mostrarUSD: true },
  formato: { hora: '24', unidades: 'km' },
  idioma: { interfaz: 'es', destinoTraductor: 'en' },
  contactos: [
    { id: 1, nombre: 'Mamá', telefono: '+57 300 123 4567', relacion: 'Familia', principal: true },
    { id: 2, nombre: 'Carlos', telefono: '+507 6000 0000', relacion: 'Amigo', principal: false },
  ],
  notificaciones: { campana: true, correo: true, recordatorio: 30, tipos: { proximaActividad: true, alertasOficiales: true, reservas: true, tareasPendientes: true, gastoLimite: true } },
  offline: { autoGuardar: true, guardar: { itinerario: true, hospedaje: true, emergencias: true, frases: true, reservas: true, pasaporte: false }, ultimaActualizacion: '2026-12-11T21:40:00', tamanoMB: 4.2 },
  ubicacion: { compartir: false, precision: 'alta' },
  accesibilidad: { tamanoLetra: 'normal', altoContraste: false, reducirAnimaciones: false, mostrarMascotas: true },
  privacidad: { copiaPasaporte: false, dispositivos: ['Chrome · Windows', 'Safari · iPhone'] },
  demo: { fechaHora: '2026-12-13T09:15:00' },
};

let _state = null;
let _listeners = {};
let _globalListeners = [];
let _supabaseUser = null;
let _syncing = false;

function _deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
function _getByPath(obj, path) {
  const parts = path.split('.');
  let cur = obj;
  for (const p of parts) { if (cur === null || cur === undefined) return undefined; cur = cur[p]; }
  return cur;
}
function _setByPath(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}
function _notify(path, value) {
  const cbs = _listeners[path] || [];
  cbs.forEach(cb => cb(value, path));
  const parts = path.split('.');
  for (let i = parts.length - 1; i > 0; i--) {
    const parentPath = parts.slice(0, i).join('.');
    const parentCbs = _listeners[parentPath] || [];
    parentCbs.forEach(cb => cb(_getByPath(_state, parentPath), parentPath));
  }
  _globalListeners.forEach(cb => cb(path, value));
  window.dispatchEvent(new CustomEvent('kavari:cambio', { detail: { ruta: path, valor: value } }));
}
function _mergeDefaults(def, saved) {
  if (typeof saved !== 'object' || saved === null) return def;
  const result = _deepClone(def);
  for (const key of Object.keys(saved)) {
    if (typeof saved[key] === 'object' && saved[key] !== null && !Array.isArray(saved[key]) && typeof result[key] === 'object' && result[key] !== null && !Array.isArray(result[key])) {
      result[key] = _mergeDefaults(result[key], saved[key]);
    } else {
      result[key] = saved[key];
    }
  }
  return result;
}

// === SUPABASE SYNC ===
async function syncFromSupabase() {
  if (!window.KavariSupabase) return false;
  const sb = window.KavariSupabase.getSupabase();
  if (!sb) return false;
  const user = await window.KavariSupabase.getUser();
  if (!user) return false;
  _supabaseUser = user;

  try {
    // Fetch user profile
    const { data: perfil } = await sb.from('usuarios').select('*').eq('auth_id', user.id).single();
    if (perfil) {
      _state.perfil.nombre = perfil.nombre || _state.perfil.nombre;
      _state.perfil.correo = perfil.correo || _state.perfil.correo;
      _state.perfil.nacionalidad = perfil.nacionalidad || _state.perfil.nacionalidad;
      _state.perfil.avatar = perfil.avatar || _state.perfil.avatar;
    }

    // Fetch trip
    const { data: viaje } = await sb.from('viajes').select('*').eq('usuario_id', perfil?.id).order('created_at', { ascending: false }).limit(1).single();
    if (viaje) {
      _state.viaje.pais = viaje.pais || _state.viaje.pais;
      _state.viaje.fechaInicio = viaje.fecha_inicio || _state.viaje.fechaInicio;
      _state.viaje.fechaFin = viaje.fecha_fin || _state.viaje.fechaFin;
      _state.viaje.presupuestoTotal = viaje.presupuesto_total || _state.viaje.presupuestoTotal;
      if (viaje.hospedaje_nombre) {
        _state.viaje.hospedaje.nombre = viaje.hospedaje_nombre;
        _state.viaje.hospedaje.direccion = viaje.hospedaje_direccion;
        _state.viaje.hospedaje.lat = viaje.hospedaje_lat;
        _state.viaje.hospedaje.lng = viaje.hospedaje_lng;
      }
      _state.moneda.codigo = viaje.moneda_codigo || _state.moneda.codigo;
      _state.moneda.tasa = viaje.moneda_tasa || _state.moneda.tasa;

      // Fetch activities
      const { data: acts } = await sb.from('actividades').select('*').eq('viaje_id', viaje.id).order('dia').order('hora');
      if (acts && acts.length > 0) {
        // Store in a global for kavari-data.js compatibility
        window._supabaseActividades = acts.map(a => ({
          id: a.id, dia: a.dia, hora: a.hora, titulo: a.titulo, lugar: a.lugar,
          categoria: a.categoria, precioEstimado: parseFloat(a.precio_estimado), aproximado: a.aproximado,
          lat: parseFloat(a.lat), lng: parseFloat(a.lng), foto: a.foto, completada: a.completada, gastoId: a.gasto_id,
        }));
      }

      // Fetch expenses
      const { data: gastos } = await sb.from('gastos').select('*').eq('viaje_id', viaje.id).order('id', { ascending: false });
      if (gastos && gastos.length > 0) {
        window._supabaseGastos = gastos.map(g => ({
          id: g.id, dia: g.dia, fecha: g.fecha, descripcion: g.descripcion,
          categoria: g.categoria, monto: parseFloat(g.monto), origen: g.origen, actividadId: g.actividad_id,
        }));
      }
    }

    // Fetch contacts
    const { data: contactos } = await sb.from('contactos').select('*').eq('usuario_id', perfil?.id);
    if (contactos && contactos.length > 0) {
      _state.contactos = contactos.map(c => ({
        id: c.id, nombre: c.nombre, telefono: c.telefono, relacion: c.relacion, principal: c.principal,
      }));
    }

    localStorage.setItem(KAVARI_STORE_KEY, JSON.stringify(_state));
    return true;
  } catch (e) {
    console.warn('Supabase sync failed, using local data:', e);
    return false;
  }
}

async function syncToSupabase(path, value) {
  if (!window.KavariSupabase || _syncing) return;
  const sb = window.KavariSupabase.getSupabase();
  if (!sb || !_supabaseUser) return;

  _syncing = true;
  try {
    // Sync profile changes
    if (path.startsWith('perfil.')) {
      const field = path.replace('perfil.', '');
      const perfil = await sb.from('usuarios').select('id').eq('auth_id', _supabaseUser.id).single();
      if (perfil.data) {
        await sb.from('usuarios').update({ [field === 'nombre' ? 'nombre' : field === 'correo' ? 'correo' : field === 'nacionalidad' ? 'nacionalidad' : field]: value }).eq('id', perfil.data.id);
      }
    }
    // Sync trip changes
    if (path.startsWith('viaje.')) {
      // Update latest trip
      const perfil = await sb.from('usuarios').select('id').eq('auth_id', _supabaseUser.id).single();
      if (perfil.data) {
        const field = path.replace('viaje.', '');
        const update = {};
        if (field === 'pais') update.pais = value;
        else if (field === 'fechaInicio') update.fecha_inicio = value;
        else if (field === 'fechaFin') update.fecha_fin = value;
        else if (field === 'presupuestoTotal') update.presupuesto_total = value;
        else if (field === 'hospedaje.nombre') update.hospedaje_nombre = value;
        else if (field === 'hospedaje.direccion') update.hospedaje_direccion = value;
        if (Object.keys(update).length > 0) {
          await sb.from('viajes').update(update).eq('usuario_id', perfil.data.id);
        }
      }
    }
    // Sync contacts
    if (path === 'contactos') {
      // Replace all contacts
      const perfil = await sb.from('usuarios').select('id').eq('auth_id', _supabaseUser.id).single();
      if (perfil.data) {
        await sb.from('contactos').delete().eq('usuario_id', perfil.data.id);
        if (Array.isArray(value)) {
          const rows = value.map(c => ({
            usuario_id: perfil.data.id,
            nombre: c.nombre,
            telefono: c.telefono,
            relacion: c.relacion || 'Otro',
            principal: c.principal || false,
          }));
          await sb.from('contactos').insert(rows);
        }
      }
    }
  } catch (e) {
    console.warn('Supabase sync failed:', e);
  } finally {
    _syncing = false;
  }
}

// === PUBLIC API ===

function obtener(ruta) {
  if (!_state) _state = cargar();
  if (!ruta) return _deepClone(_state);
  return _deepClone(_getByPath(_state, ruta));
}

function cambiar(ruta, valor) {
  if (!_state) _state = cargar();
  _setByPath(_state, ruta, valor);
  guardar(_state);
  _notify(ruta, valor);
  // Sync to Supabase in background
  syncToSupabase(ruta, valor);
  return true;
}

function suscribir(ruta, funcion) {
  if (!_listeners[ruta]) _listeners[ruta] = [];
  _listeners[ruta].push(funcion);
  return () => { _listeners[ruta] = (_listeners[ruta] || []).filter(cb => cb !== funcion); };
}

function suscribirGlobal(funcion) {
  _globalListeners.push(funcion);
  return () => { _globalListeners = _globalListeners.filter(cb => cb !== funcion); };
}

function guardar(state) { localStorage.setItem(getStoreKey(), JSON.stringify(state)); }

function cargar() {
  try {
    const raw = localStorage.getItem(getStoreKey());
    if (raw) return _mergeDefaults(_deepClone(DEFAULT_STORE), JSON.parse(raw));
  } catch (e) {}
  return _deepClone(DEFAULT_STORE);
}

function restablecer() {
  _state = _deepClone(DEFAULT_STORE);
  guardar(_state);
  window.dispatchEvent(new CustomEvent('kavari:cambio', { detail: { ruta: '*', valor: _state } }));
  _globalListeners.forEach(cb => cb('*', _state));
  Object.keys(_listeners).forEach(ruta => { (_listeners[ruta] || []).forEach(cb => cb(_getByPath(_state, ruta), ruta)); });
}

async function initStore() {
  _state = cargar();
  // Try to sync from Supabase
  const synced = await syncFromSupabase();
  if (synced) {
    guardar(_state);
    console.log('Synced from Supabase');
  }
  // Listen for storage events from other tabs
  window.addEventListener('storage', (e) => {
    if (e.key === KAVARI_STORE_KEY && e.newValue) {
      try {
        _state = _mergeDefaults(_deepClone(DEFAULT_STORE), JSON.parse(e.newValue));
        window.dispatchEvent(new CustomEvent('kavari:cambio', { detail: { ruta: '*', valor: _state } }));
        _globalListeners.forEach(cb => cb('*', _state));
        Object.keys(_listeners).forEach(ruta => { (_listeners[ruta] || []).forEach(cb => cb(_getByPath(_state, ruta), ruta)); });
      } catch (ex) {}
    }
  });
  return _state;
}

window.KavariStore = { obtener, cambiar, suscribir, suscribirGlobal, restablecer, initStore, guardar, cargar, syncFromSupabase, syncToSupabase, setCurrentUser, clearCurrentUser, getStoreKey };