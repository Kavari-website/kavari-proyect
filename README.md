# KAVARI · Tu compañero de viaje inteligente

Sitio web de turismo que acompaña al viajero antes, durante y después de su viaje por Latinoamérica y el Caribe.

## Estructura del proyecto

```
├── index.html              # Portada pública
├── login.html              # Iniciar sesión
├── inicio.html             # Inicio del viaje (dashboard)
├── explorar.html           # Explorar destinos
├── itinerario.html         # Mi itinerario (Planner)
├── presupuesto.html        # Mi presupuesto (Planner)
├── antes-de-viajar.html    # Antes de viajar (Planner)
├── traductor.html          # Traductor (Planner)
├── emergencia.html         # Emergencia (SafeTrip)
├── documentos.html         # Documentos y alertas (SafeTrip)
├── servicios.html          # Servicios (Connect)
├── tours.html              # Tours y guías (Connect)
├── reservas.html           # Mis reservas (Connect)
├── guias.html              # Para guías (Connect)
├── kari.html               # KARI chat (Connect)
├── configuracion.html      # Configuración (Cuenta)
├── css/
│   └── kavari-design.css   # Design system compartido
├── js/
│   ├── config.js           # Configuración (sin claves reales)
│   ├── config.local.js     # Claves reales (gitignored)
│   ├── store.js            # Store global (obtener, cambiar, suscribir, restablecer)
│   ├── utils.js            # Utilidades (formatoDinero, t, datosPais, etc.)
│   ├── kavari-data.js      # Datos de ejemplo + funciones de cálculo
│   ├── kavari-maps.js      # Mapas (Leaflet + OpenStreetMap)
│   ├── supabase.js         # Cliente Supabase
│   ├── gemini.js           # Integración Gemini AI
│   └── botpress.js         # Integración Botpress (KARI)
├── img/
│   ├── logo-icono.png      # Logo (pon tu archivo aquí)
│   ├── kari.png            # Mascota KARI (pon tu archivo aquí)
│   ├── kari.svg            # Fallback de KARI
│   └── vari.png            # Mascota VARI (pon tu archivo aquí)
└── supabase/
    ├── schema.sql           # Esquema de base de datos
    ├── deploy-guide.md      # Guía de despliegue
    └── functions/
        ├── generate-itinerary/  # Edge Function (Gemini)
        └── paguelofacil-payment/  # Edge Function (pagos)
        └── send-sms/            # Edge Function (Twilio SMS)
```

## Configuración

### 1. Claves de API
Copia `js/config.js` a `js/config.local.js` y pon tus claves reales:
```javascript
const KAVARI_CONFIG_LOCAL = {
  gemini: { apiKey: 'tu_api_key_aqui' },
  // paguelofacil: { apiKey: '...', merchantId: '...' },
  // twilio: { accountSid: '...', authToken: '...', phoneNumber: '...' },
};
```

`config.local.js` está en `.gitignore` y no se sube a GitHub.

### 2. Imágenes
Pon tus archivos en la carpeta `img/`:
- `logo-icono.png` (PNG) — Logo del sidebar
- `kari.png` (o .svg) — Mascota KARI
- `vari.png` (o .svg) — Mascota VARI

El código tiene fallback a SVG si no existe la imagen.

### 3. Supabase
1. Ejecuta `supabase/schema.sql` en el SQL Editor de Supabase
2. Despliega las Edge Functions (ver `supabase/deploy-guide.md`)

## Tecnologías
- **Frontend**: HTML + Tailwind CSS (CDN) + JavaScript
- **Mapas**: Leaflet + CartoDB Dark Matter (OpenStreetMap)
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **IA**: Gemini 3 Flash (generación de itinerarios)
- **Chat**: Botpress (KARI)
- **Pagos**: PagueloFacil (etapa 3)
- **SMS**: Twilio (SafeTrip automático)

## Seguridad
- Las claves de API están en `config.local.js` (gitignored)
- `config.js` contiene solo placeholders
- Las claves de Supabase Edge Functions se configuran como secrets
- KAVARI nunca guarda datos de tarjetas
- Row Level Security (RLS) en todas las tablas

## Licencia
Propuesta de diseño · Datos de ejemplo
EOF
echo "README.md created"