// KAVARI · Supabase Client (supabase.js)
// Credenciales del proyecto Supabase
const SUPABASE_URL = (window.KavariConfig?.supabase?.url) || 'https://vfgktezlhbisayvntgvf.supabase.co';
const SUPABASE_ANON_KEY = (window.KavariConfig?.supabase?.anonKey) || '';

// Load Supabase JS client from CDN
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

let supabaseClient = null;

function initSupabase() {
  if (typeof supabase !== 'undefined' && supabase.createClient) {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('Supabase client initialized');
    return supabaseClient;
  }
  console.warn('Supabase JS not loaded. Add CDN script to HTML.');
  return null;
}

function getSupabase() {
  if (!supabaseClient) initSupabase();
  return supabaseClient;
}

// === AUTH HELPERS ===
async function signUp(email, password, nombre) {
  const sb = getSupabase();
  if (!sb) return { error: 'Supabase no disponible' };
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { data: { nombre } },
  });
  return { data, error };
}

async function signIn(email, password) {
  const sb = getSupabase();
  if (!sb) return { error: 'Supabase no disponible' };
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function signOut() {
  const sb = getSupabase();
  if (!sb) return { error: 'Supabase no disponible' };
  const { error } = await sb.auth.signOut();
  return { error };
}

async function getUser() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data: { user } } = await sb.auth.getUser();
  return user;
}

async function getSession() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data: { session } } = await sb.auth.getSession();
  return session;
}

// === DATABASE HELPERS ===
async function fetchTable(table, filters = {}) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: 'Supabase no disponible' };
  let query = sb.from(table).select('*');
  Object.entries(filters).forEach(([key, val]) => {
    query = query.eq(key, val);
  });
  const { data, error } = await query;
  return { data, error };
}

async function insertRow(table, row) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: 'Supabase no disponible' };
  const { data, error } = await sb.from(table).insert(row).select();
  return { data, error };
}

async function updateRow(table, id, updates) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: 'Supabase no disponible' };
  const { data, error } = await sb.from(table).update(updates).eq('id', id).select();
  return { data, error };
}

async function deleteRow(table, id) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: 'Supabase no disponible' };
  const { data, error } = await sb.from(table).delete().eq('id', id);
  return { data, error };
}

// === STORAGE HELPERS ===
async function uploadFile(bucket, path, file) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: 'Supabase no disponible' };
  const { data, error } = await sb.storage.from(bucket).upload(path, file);
  return { data, error };
}

async function getPublicUrl(bucket, path) {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = sb.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl;
}

// === EXPORT ===
window.KavariSupabase = {
  initSupabase, getSupabase,
  signUp, signIn, signOut, getUser, getSession,
  fetchTable, insertRow, updateRow, deleteRow,
  uploadFile, getPublicUrl,
  SUPABASE_URL, SUPABASE_ANON_KEY,
};