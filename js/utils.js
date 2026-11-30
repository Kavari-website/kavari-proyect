// KAVARI · Utilidades compartidas (utils.js)
// Funciones que usan los ajustes del store.
// Depende de store.js

const KAVARI_PAISES = {
  PA: {
    nombre: 'Panamá',
    codigo: 'PA',
    numeros: { principal: '911', policia: '104', bomberos: '103', ambulancia: '911' },
    fuente: 'SUME 911 · SINAPROC',
    embajada: { nombre: 'Embajada de Colombia', direccion: 'Calle 50, Panamá', telefono: '+507 263-8000', horario: 'Lun-Vie 9:00-17:00' },
    servicios: ['PedidosYa', 'Uber Eats', 'Uber', 'Metro de Panamá'],
    lugares: [],
  },
  CR: {
    nombre: 'Costa Rica',
    codigo: 'CR',
    numeros: { principal: '911', policia: '911', bomberos: '118', ambulancia: '911' },
    fuente: 'SINAPROC Costa Rica',
    embajada: { nombre: 'Embajada de Colombia', direccion: 'San José, Costa Rica', telefono: '+506 2233-0000', horario: 'Lun-Vie 9:00-17:00' },
    servicios: ['Uber Eats', 'Uber'],
    lugares: [],
  },
  CO: {
    nombre: 'Colombia',
    codigo: 'CO',
    numeros: { principal: '123', policia: '123', bomberos: '119', ambulancia: '123' },
    fuente: 'Policía Nacional de Colombia',
    embajada: { nombre: 'Embajada de España', direccion: 'Bogotá, Colombia', telefono: '+57 1 620-0000', horario: 'Lun-Vie 9:00-17:00' },
    servicios: ['Rappi', 'Uber Eats', 'Uber', 'TransMilenio'],
    lugares: [],
  },
  MX: {
    nombre: 'México',
    codigo: 'MX',
    numeros: { principal: '911', policia: '911', bomberos: '911', ambulancia: '911' },
    fuente: 'CENAPRED',
    embajada: { nombre: 'Embajada de Colombia', direccion: 'Ciudad de México', telefono: '+52 55 5555-0000', horario: 'Lun-Vie 9:00-17:00' },
    servicios: ['Rappi', 'Uber Eats', 'Uber'],
    lugares: [],
  },
};

const TASAS_EJEMPLO = {
  USD: 1,
  COP: 4100,
  MXN: 17.5,
  CRC: 520,
  PEN: 3.75,
  EUR: 0.92,
};

const DICCIONARIO = {
  es: {
    'nav.inicio': 'Inicio del viaje',
    'nav.explorar': 'Explorar',
    'nav.itinerario': 'Mi itinerario',
    'nav.presupuesto': 'Mi presupuesto',
    'nav.antes': 'Antes de viajar',
    'nav.traductor': 'Traductor',
    'nav.emergencia': 'Emergencia',
    'nav.documentos': 'Documentos y alertas',
    'nav.servicios': 'Servicios',
    'nav.tours': 'Tours y guías',
    'nav.reservas': 'Mis reservas',
    'nav.ayuda': 'Centro de ayuda',
    'nav.config': 'Configuración',
    'btn.emergencia': 'Emergencia 911',
    'btn.guardar': 'Guardar cambios',
    'btn.cancelar': 'Cancelar',
    'title.config': 'Configuración',
    'subtitle.config': 'Los cambios se aplican en todo KAVARI',
    'section.perfil': 'Perfil',
    'section.viaje': 'Mi viaje',
    'section.moneda': 'Moneda y región',
    'section.idioma': 'Idioma',
    'section.contactos': 'Contactos de confianza',
    'section.notificaciones': 'Notificaciones',
    'section.offline': 'Sin conexión',
    'section.accesibilidad': 'Accesibilidad y apariencia',
    'section.privacidad': 'Privacidad y seguridad',
    'section.demo': 'Demo',
  },
  en: {
    'nav.inicio': 'Trip home',
    'nav.explorar': 'Explore',
    'nav.itinerario': 'My itinerary',
    'nav.presupuesto': 'My budget',
    'nav.antes': 'Before travel',
    'nav.traductor': 'Translator',
    'nav.emergencia': 'Emergency',
    'nav.documentos': 'Documents & alerts',
    'nav.servicios': 'Services',
    'nav.tours': 'Tours & guides',
    'nav.reservas': 'My reservations',
    'nav.ayuda': 'Help center',
    'nav.config': 'Settings',
    'btn.emergencia': 'Emergency 911',
    'btn.guardar': 'Save changes',
    'btn.cancelar': 'Cancel',
    'title.config': 'Settings',
    'subtitle.config': 'Changes apply across all of KAVARI',
    'section.perfil': 'Profile',
    'section.viaje': 'My trip',
    'section.moneda': 'Currency & region',
    'section.idioma': 'Language',
    'section.contactos': 'Trusted contacts',
    'section.notificaciones': 'Notifications',
    'section.offline': 'Offline',
    'section.accesibilidad': 'Accessibility & appearance',
    'section.privacidad': 'Privacy & security',
    'section.demo': 'Demo',
  },
  pt: {
    'nav.inicio': 'Início da viagem',
    'nav.explorar': 'Explorar',
    'nav.itinerario': 'Meu itinerário',
    'nav.presupuesto': 'Meu orçamento',
    'nav.antes': 'Antes de viajar',
    'nav.traductor': 'Tradutor',
    'nav.emergencia': 'Emergência',
    'nav.documentos': 'Documentos e alertas',
    'nav.servicios': 'Serviços',
    'nav.tours': 'Tours e guias',
    'nav.reservas': 'Minhas reservas',
    'nav.ayuda': 'Central de ajuda',
    'nav.config': 'Configurações',
    'btn.emergencia': 'Emergência 911',
    'btn.guardar': 'Salvar alterações',
    'btn.cancelar': 'Cancelar',
    'title.config': 'Configurações',
    'subtitle.config': 'As alterações se aplicam em todo o KAVARI',
    'section.perfil': 'Perfil',
    'section.viaje': 'Minha viagem',
    'section.moneda': 'Moeda e região',
    'section.idioma': 'Idioma',
    'section.contactos': 'Contatos de confiança',
    'section.notificaciones': 'Notificações',
    'section.offline': 'Offline',
    'section.accesibilidad': 'Acessibilidade e aparência',
    'section.privacidad': 'Privacidade e segurança',
    'section.demo': 'Demo',
  },
};

// === FUNCTIONS ===

function formatoDinero(usd) {
  const store = window.KavariStore.obtener();
  const moneda = store.moneda.codigo;
  const tasa = store.moneda.tasa;
  const mostrarUSD = store.moneda.mostrarUSD;
  const converted = usd * tasa;
  const formatted = converted.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).replace(/,/g, '.');
  if (moneda === 'USD') return `${formatted} USD`;
  const usdStr = usd.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).replace(/,/g, '.');
  if (mostrarUSD && moneda !== 'USD') return `${formatted} ${moneda} (${usdStr} USD)`;
  return `${formatted} ${moneda}`;
}

function formatoFecha(fecha, incluirHora = false) {
  const store = window.KavariStore.obtener();
  const idioma = store.idioma.interfaz;
  const formatoHora = store.formato.hora;
  const d = new Date(fecha);
  const localeMap = { es: 'es-ES', en: 'en-US', pt: 'pt-BR' };
  const locale = localeMap[idioma] || 'es-ES';
  const opts = { day: 'numeric', month: 'short', year: 'numeric' };
  if (incluirHora) {
    opts.hour = '2-digit';
    opts.minute = '2-digit';
    opts.hour12 = formatoHora === '12';
  }
  return d.toLocaleDateString(locale, opts);
}

function t(clave) {
  const store = window.KavariStore.obtener();
  const idioma = store.idioma.interfaz || 'es';
  const dict = DICCIONARIO[idioma] || DICCIONARIO.es;
  return dict[clave] || clave;
}

function datosPais(codigo) {
  const code = codigo || window.KavariStore.obtener('viaje.pais');
  // Map country name to code
  const nameToCode = { 'Panamá': 'PA', 'Costa Rica': 'CR', 'Colombia': 'CO', 'México': 'MX' };
  const code2 = nameToCode[code] || code;
  return KAVARI_PAISES[code2] || KAVARI_PAISES.PA;
}

function distanciaTexto(km) {
  const store = window.KavariStore.obtener();
  const unidades = store.formato.unidades;
  if (unidades === 'mi') {
    const mi = km * 0.621371;
    return mi < 1 ? `${Math.round(mi * 1000)} ft aprox.` : `${mi.toFixed(1)} mi aprox.`;
  }
  return km < 1 ? `${Math.round(km * 1000)} m aprox.` : `${km.toFixed(1)} km aprox.`;
}

function horaTexto(hora) {
  const store = window.KavariStore.obtener();
  const formato = store.formato.hora;
  const [h, m] = hora.split(':').map(Number);
  if (formato === '12') {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
  }
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

function aplicarAccesibilidad() {
  const store = window.KavariStore.obtener();
  const acc = store.accesibilidad;
  const root = document.documentElement;

  // Font size
  const scaleMap = { 'normal': '1', 'grande': '1.15', 'muy-grande': '1.3' };
  root.style.setProperty('--escala-texto', scaleMap[acc.tamanoLetra] || '1');
  document.body.style.fontSize = `calc(1rem * ${scaleMap[acc.tamanoLetra] || '1'})`;

  // High contrast
  if (acc.altoContraste) {
    document.body.classList.add('high-contrast');
  } else {
    document.body.classList.remove('high-contrast');
  }

  // Reduced motion
  if (acc.reducirAnimaciones || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduce-motion');
  } else {
    document.body.classList.remove('reduce-motion');
  }

  // Mascots
  if (!acc.mostrarMascotas) {
    document.querySelectorAll('.kari-widget, #kari-widget, #vari-card').forEach(el => el.style.display = 'none');
  } else {
    document.querySelectorAll('.kari-widget, #kari-widget, #vari-card').forEach(el => el.style.display = '');
  }
}

function aplicarIdioma() {
  const store = window.KavariStore.obtener();
  const idioma = store.idioma.interfaz;
  document.documentElement.lang = idioma;
  // Update any elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

// === EXPORT ===
window.KavariUtils = {
  formatoDinero, formatoFecha, t, datosPais, distanciaTexto, horaTexto,
  aplicarAccesibilidad, aplicarIdioma, TASAS_EJEMPLO, KAVARI_PAISES, DICCIONARIO,
};
