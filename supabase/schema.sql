-- KAVARI · Esquema de base de datos para Supabase
-- Ejecutar en: Supabase Dashboard → SQL Editor → New Query

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- === USUARIOS (perfil) ===
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL DEFAULT 'Usuario',
  correo TEXT,
  nacionalidad TEXT DEFAULT 'Colombia',
  avatar TEXT DEFAULT 'iniciales',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- === VIAJES ===
CREATE TABLE IF NOT EXISTS viajes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  pais TEXT NOT NULL DEFAULT 'Panamá',
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  presupuesto_total NUMERIC(10,2) DEFAULT 500,
  hospedaje_nombre TEXT,
  hospedaje_direccion TEXT,
  hospedaje_lat NUMERIC(10,6),
  hospedaje_lng NUMERIC(10,6),
  moneda_codigo TEXT DEFAULT 'USD',
  moneda_tasa NUMERIC(10,4) DEFAULT 4100,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- === ACTIVIDADES ===
CREATE TABLE IF NOT EXISTS actividades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  viaje_id UUID REFERENCES viajes(id) ON DELETE CASCADE,
  dia INTEGER NOT NULL,
  hora TEXT NOT NULL,
  titulo TEXT NOT NULL,
  lugar TEXT,
  categoria TEXT DEFAULT 'actividades',
  precio_estimado NUMERIC(10,2) DEFAULT 0,
  aproximado BOOLEAN DEFAULT false,
  lat NUMERIC(10,6),
  lng NUMERIC(10,6),
  foto TEXT,
  completada BOOLEAN DEFAULT false,
  gasto_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === GASTOS ===
CREATE TABLE IF NOT EXISTS gastos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  viaje_id UUID REFERENCES viajes(id) ON DELETE CASCADE,
  dia INTEGER NOT NULL,
  fecha DATE,
  descripcion TEXT NOT NULL,
  categoria TEXT DEFAULT 'comida',
  monto NUMERIC(10,2) NOT NULL,
  origen TEXT DEFAULT 'manual', -- 'itinerario', 'manual', 'reserva'
  actividad_id UUID REFERENCES actividades(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === CONTACTOS ===
CREATE TABLE IF NOT EXISTS contactos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  relacion TEXT DEFAULT 'Otro',
  principal BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === RESERVAS ===
CREATE TABLE IF NOT EXISTS reservas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  tour_id UUID,
  tour_titulo TEXT NOT NULL,
  zona TEXT,
  fecha DATE NOT NULL,
  personas INTEGER DEFAULT 1,
  total NUMERIC(10,2) NOT NULL,
  codigo TEXT NOT NULL,
  estado TEXT DEFAULT 'proxima', -- 'proxima', 'pasada', 'cancelada'
  foto TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === GUÍAS ===
CREATE TABLE IF NOT EXISTS guias (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  alias TEXT NOT NULL,
  zona TEXT NOT NULL,
  idiomas TEXT[] DEFAULT '{}',
  verificado BOOLEAN DEFAULT false,
  membresia TEXT DEFAULT 'plata', -- 'plata', 'oro', 'diamante'
  whatsapp TEXT,
  verificacion JSONB DEFAULT '{}',
  fecha_revision TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === TOURS ===
CREATE TABLE IF NOT EXISTS tours (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guia_id UUID REFERENCES guias(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  zona TEXT NOT NULL,
  categoria TEXT DEFAULT 'naturaleza',
  descripcion TEXT,
  duracion TEXT,
  max_personas INTEGER DEFAULT 6,
  precio NUMERIC(10,2) NOT NULL,
  punto_encuentro TEXT,
  lat NUMERIC(10,6),
  lng NUMERIC(10,6),
  foto TEXT,
  publicado BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === RESEÑAS ===
CREATE TABLE IF NOT EXISTS resenas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
  autor TEXT NOT NULL,
  pais TEXT,
  estrellas INTEGER CHECK (estrellas >= 1 AND estrellas <= 5),
  texto TEXT,
  fecha DATE DEFAULT CURRENT_DATE,
  reserva_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === FRASES GUARDADAS ===
CREATE TABLE IF NOT EXISTS frases_guardadas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  origen TEXT NOT NULL,
  destino TEXT NOT NULL,
  texto_origen TEXT NOT NULL,
  texto_destino TEXT NOT NULL,
  fuente TEXT DEFAULT 'api', -- 'api' o 'equipo'
  fecha TIMESTAMPTZ DEFAULT NOW()
);

-- === ZONAS PELIGROSAS ===
CREATE TABLE IF NOT EXISTS zonas_peligrosas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pais TEXT NOT NULL,
  nombre TEXT NOT NULL,
  lat NUMERIC(10,6) NOT NULL,
  lng NUMERIC(10,6) NOT NULL,
  radio_km NUMERIC(5,2) DEFAULT 1,
  nivel TEXT DEFAULT 'medio', -- 'bajo', 'medio', 'alto'
  descripcion TEXT,
  fuente TEXT,
  verificado BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- === ROW LEVEL SECURITY (RLS) ===
-- Habilitar RLS en todas las tablas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE viajes ENABLE ROW LEVEL SECURITY;
ALTER TABLE actividades ENABLE ROW LEVEL SECURITY;
ALTER TABLE gastos ENABLE ROW LEVEL SECURITY;
ALTER TABLE contactos ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;
ALTER TABLE frases_guardadas ENABLE ROW LEVEL SECURITY;

-- Políticas: cada usuario solo ve sus propios datos
CREATE POLICY "usuarios_own" ON usuarios FOR ALL USING (auth.uid() = auth_id);
CREATE POLICY "viajes_own" ON viajes FOR ALL USING (usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid()));
CREATE POLICY "actividades_own" ON actividades FOR ALL USING (viaje_id IN (SELECT id FROM viajes WHERE usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid())));
CREATE POLICY "gastos_own" ON gastos FOR ALL USING (viaje_id IN (SELECT id FROM viajes WHERE usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid())));
CREATE POLICY "contactos_own" ON contactos FOR ALL USING (usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid()));
CREATE POLICY "reservas_own" ON reservas FOR ALL USING (usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid()));
CREATE POLICY "frases_own" ON frases_guardadas FOR ALL USING (usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid()));

-- Tours y guías son públicos (solo lectura)
CREATE POLICY "tours_public_read" ON tours FOR SELECT USING (publicado = true);
CREATE POLICY "guias_public_read" ON guias FOR SELECT USING (verificado = true);
CREATE POLICY "resenas_public_read" ON resenas FOR SELECT USING (true);
CREATE POLICY "zonas_public_read" ON zonas_peligrosas FOR SELECT USING (true);

-- === ÍNDICES ===
CREATE INDEX IF NOT EXISTS idx_viajes_usuario ON viajes(usuario_id);
CREATE INDEX IF NOT EXISTS idx_actividades_viaje ON actividades(viaje_id);
CREATE INDEX IF NOT EXISTS idx_actividades_dia ON actividades(dia);
CREATE INDEX IF NOT EXISTS idx_gastos_viaje ON gastos(viaje_id);
CREATE INDEX IF NOT EXISTS idx_gastos_dia ON gastos(dia);
CREATE INDEX IF NOT EXISTS idx_contactos_usuario ON contactos(usuario_id);
CREATE INDEX IF NOT EXISTS idx_reservas_usuario ON reservas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_tours_guia ON tours(guia_id);
CREATE INDEX IF NOT EXISTS idx_tours_publicado ON tours(publicado);
CREATE INDEX IF NOT EXISTS idx_resenas_tour ON resenas(tour_id);
CREATE INDEX IF NOT EXISTS idx_zonas_pais ON zonas_peligrosas(pais);

-- === FUNCIÓN: actualizar updated_at automáticamente ===
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_viajes_updated_at BEFORE UPDATE ON viajes FOR EACH ROW EXECUTE FUNCTION update_updated_at();
PYEOF
echo "schema.sql written"
-- === PAGOS (PagueloFacil) ===
CREATE TABLE IF NOT EXISTS pagos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reserva_id UUID REFERENCES reservas(id) ON DELETE CASCADE,
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  monto NUMERIC(10,2) NOT NULL,
  estado TEXT DEFAULT 'pendiente', -- 'pendiente', 'aprobado', 'fallido'
  referencia TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE pagos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pagos_own" ON pagos FOR ALL USING (usuario_id IN (SELECT id FROM usuarios WHERE auth_id = auth.uid()));
CREATE INDEX IF NOT EXISTS idx_pagos_reserva ON pagos(reserva_id);
CREATE INDEX IF NOT EXISTS idx_pagos_referencia ON pagos(referencia);
