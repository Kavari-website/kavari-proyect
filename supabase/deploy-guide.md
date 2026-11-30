# KAVARI · Guía de despliegue de Edge Functions

## Prerrequisitos
1. Instalar Supabase CLI: https://supabase.com/docs/guides/cli
2. Iniciar sesión: `supabase login`
3. Vincular proyecto: `supabase link --project-ref vfgktezlhbisayvntgvf`

## Desplegar la Edge Function de Gemini

### 1. Configurar el secret (clave de Gemini)
```bash
supabase secrets set GEMINI_API_KEY=tu_api_key_aqui
```

### 2. Desplegar la función
```bash
supabase functions deploy generate-itinerary
```

### 3. Verificar
```bash
curl -X POST https://vfgktezlhbisayvntgvf.supabase.co/functions/v1/generate-itinerary \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -d '{"dias":2,"presupuestoDiario":100,"estilo":"normal","intereses":["cultura","gastronomia"],"pais":"Panamá"}'
```

## Desplegar el esquema de base de datos

### 1. Ejecutar el SQL
Ir a: https://supabase.com/dashboard/project/vfgktezlhbisayvntgvf/sql/new
Copiar y pegar el contenido de `supabase/schema.sql`

### 2. Verificar tablas
Ir a: https://supabase.com/dashboard/project/vfgktezlhbisayvntgvf/editor

## Configurar Auth (opcional)
1. Ir a: Authentication → Providers
2. Habilitar Email (ya viene por defecto)
3. Para Google/Apple: configurar OAuth

## Estructura de archivos creados
```
js/
  supabase.js          ← Cliente Supabase
  gemini.js            ← Integración Gemini (Edge Function + fallback)
  store.js             ← Store global con sync Supabase
  utils.js             ← Utilidades (formatoDinero, t, datosPais, etc.)
  kavari-data.js       ← Datos de ejemplo + funciones de cálculo
  botpress.js          ← Integración Botpress

supabase/
  schema.sql           ← Esquema de base de datos
  functions/
    generate-itinerary/
      index.ts         ← Edge Function para Gemini
```
PYEOF
echo "deploy-guide.md written"
## PagueloFacil (pagos)

### Configurar secrets
```bash
supabase secrets set PAGUELOFACIL_API_KEY=TU_API_KEY
supabase secrets set PAGUELOFACIL_MERCHANT_ID=TU_MERCHANT_ID
supabase secrets set SITE_URL=https://tu-dominio.com
```

### Desplegar
```bash
supabase functions deploy paguelofacil-payment
```

### Flujo de pago
1. Usuario toca "Pagar" en tours.html
2. Se llama a la Edge Function create-payment
3. Edge Function crea el pago en PagueloFacil
4. Usuario es redirigido a la página de PagueloFacil
5. PagueloFacil envía webhook a /webhook
6. Edge Function verifica y actualiza la reserva
7. Usuario vuelve a KAVARI con confirmación

### Tabla adicional en schema.sql
La tabla `pagos` ya está incluida en schema.sql

## Send SMS (Twilio) - Para SafeTrip automático

### Configurar secrets
```bash
supabase secrets set TWILIO_ACCOUNT_SID=your_account_sid
supabase secrets set TWILIO_AUTH_TOKEN=your_auth_token
supabase secrets set TWILIO_PHONE_NUMBER=+1234567890
```

### Desplegar
```bash
supabase functions deploy send-sms
```

### Flujo automático
1. Usuario activa "Compartir ubicación" toggle
2. Usuario establece timer (15/30/60 min o personalizado)
3. Se envía WhatsApp inicial con ubicación
4. Si timer expira → intenta enviar SMS automáticamente via Twilio
5. Si Twilio no está configurado → abre WhatsApp como fallback
6. Si toggle está OFF → no se envía nada

### Obtener credenciales Twilio
1. Crear cuenta en https://www.twilio.com
2. Ir a Console → Account Info
3. Copiar Account SID y Auth Token
4. Comprar un número de teléfono (o usar trial number)
5. El número debe tener capacidad de SMS
