/* App móvil - Biblioteca UAJMS 2026
   Pantallas (sección 8 del proyecto):
   8.1 Login  ->  POST /auth/login
   8.2 Lista de préstamos del usuario -> GET /prestamos/mis-prestamos (con token)
       Al tocar un préstamo se despliega el detalle (libros).                         */

const $ = (id) => document.getElementById(id);
const CLAVE = { servidor: 'bib_servidor', sesion: 'bib_sesion' };
const SERVIDOR_POR_DEFECTO = 'http://localhost:8081';

/* ---------- almacenamiento (protegido por si falla) ---------- */
function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignorar */ } }
function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function borrar(k) { try { localStorage.removeItem(k); } catch (e) { /* ignorar */ } }

function servidor() {
  const url = ($('servidor').value || leer(CLAVE.servidor) || SERVIDOR_POR_DEFECTO).trim();
  return url.replace(/\/+$/, '');
}

/* ---------- red ---------- */
async function api(ruta, opciones = {}, token = null) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  const headers = { 'Content-Type': 'application/json', ...(opciones.headers || {}) };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  try {
    const r = await fetch(servidor() + ruta, { ...opciones, headers, signal: ctrl.signal });
    let cuerpo = null;
    try { cuerpo = await r.json(); } catch (e) { /* sin cuerpo */ }
    if (!r.ok) {
      const err = new Error((cuerpo && (cuerpo.mensaje || cuerpo.message)) || 'Error ' + r.status);
      err.status = r.status;
      throw err;
    }
    return cuerpo;
  } catch (e) {
    if (e.status) throw e;
    const err = new Error('No se pudo conectar con el servidor. Revisa la URL en "⚙ Servidor", ' +
      'que el backend esté encendido y que el celular esté en la misma red Wi-Fi.');
    err.status = 0;
    throw err;
  } finally {
    clearTimeout(t);
  }
}

/* ---------- helpers de formato ---------- */
function fecha(v) {
  if (!v) return '-';
  if (Array.isArray(v)) return [v[2], v[1], v[0]].map((n) => String(n).padStart(2, '0')).join('/');
  const [a, m, d] = String(v).substring(0, 10).split('-');
  return `${d}/${m}/${a}`;
}
function hoyISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function iso(v) {
  if (Array.isArray(v)) return v.map((n) => String(n).padStart(2, '0')).join('-');
  return String(v || '').substring(0, 10);
}
function el(tag, clase, texto) {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
function badge(texto, tipo) { return el('span', 'badge b-' + tipo, texto); }

/* estado general del préstamo */
function estadoPrestamo(p) {
  if (p.estado === 0) return { t: 'Anulado', c: 'mal' };
  const det = p.detalle || [];
  const pendientes = det.filter((d) => d.estado === 1).length;
  if (det.length > 0 && pendientes === 0) return { t: 'Devuelto', c: 'ok' };
  if (iso(p.ffin) && iso(p.ffin) < hoyISO()) return { t: 'Vencido', c: 'warn' };
  return { t: 'Prestado', c: 'warn' };
}
function estadoLibro(p, d) {
  if (p.estado === 0) return { t: 'Anulado', c: 'mal' };
  return d.estado === 1 ? { t: 'Prestado', c: 'warn' } : { t: 'Devuelto', c: 'ok' };
}

/* ---------- vistas ---------- */
function mostrar(vista) {
  $('vista-login').hidden = vista !== 'login';
  $('vista-prestamos').hidden = vista !== 'prestamos';
}

function sesion() {
  try { return JSON.parse(leer(CLAVE.sesion)); } catch (e) { return null; }
}

function cerrarSesion(mensaje) {
  borrar(CLAVE.sesion);
  $('password').value = '';
  const e = $('error-login');
  e.hidden = !mensaje;
  e.textContent = mensaje || '';
  mostrar('login');
}

/* ---------- login ---------- */
async function entrar() {
  const login = $('login').value.trim();
  const password = $('password').value;
  const err = $('error-login');
  err.hidden = true;
  if (!login || !password) {
    err.textContent = 'Ingrese su login y password.';
    err.hidden = false;
    return;
  }
  guardar(CLAVE.servidor, servidor());
  const btn = $('btn-entrar');
  btn.disabled = true;
  btn.textContent = 'Ingresando...';
  try {
    const r = await api('/auth/login', { method: 'POST', body: JSON.stringify({ login, password }) });
    guardar(CLAVE.sesion, JSON.stringify({
      token: r.token, user: r.user, username: r.username, cedula: r.cedula
    }));
    await abrirPrestamos();
  } catch (e) {
    err.textContent = e.message;
    err.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Ingresar';
  }
}

/* ---------- lista de préstamos ---------- */
async function abrirPrestamos() {
  const s = sesion();
  if (!s) return cerrarSesion();
  $('nombre-usuario').textContent = s.user || s.username;
  $('ci-usuario').textContent = s.cedula ? 'CI: ' + s.cedula : 'Sin CI registrada';
  mostrar('prestamos');
  await cargarPrestamos();
}

async function cargarPrestamos() {
  const s = sesion();
  const info = $('estado-lista');
  const ul = $('lista');
  ul.replaceChildren();
  info.textContent = 'Cargando préstamos...';
  try {
    const datos = await api('/prestamos/mis-prestamos', {}, s.token);
    if (!datos.length) {
      info.textContent = 'No tienes préstamos registrados.';
      return;
    }
    info.textContent = datos.length + (datos.length === 1 ? ' préstamo' : ' préstamos') +
      ' — toca uno para ver los libros.';
    datos.forEach((p) => ul.appendChild(tarjeta(p)));
  } catch (e) {
    if (e.status === 401 || e.status === 403) return cerrarSesion('Tu sesión expiró. Ingresa de nuevo.');
    info.textContent = e.message;
  }
}

function tarjeta(p) {
  const li = el('li', 'prestamo');
  const est = estadoPrestamo(p);

  const cab = el('button', 'cabecera');
  cab.type = 'button';
  const izq = el('div');
  const num = el('div', 'num', 'Préstamo N° ' + p.codp + ' ');
  num.appendChild(badge(est.t, est.c));
  const datos = el('div', 'datos');
  datos.append(
    'Fecha: ' + fecha(p.fecha), document.createElement('br'),
    'Del ' + fecha(p.fini) + ' al ' + fecha(p.ffin), document.createElement('br'),
    'Tipo: ' + (p.tipopres === 2 ? 'En sala' : 'A domicilio')
  );
  izq.append(num, datos);
  cab.append(izq, el('span', 'flecha', '▸'));
  cab.addEventListener('click', () => li.classList.toggle('abierto'));

  const det = el('div', 'detalle');
  const libros = p.detalle || [];
  if (!libros.length) det.appendChild(el('div', 'libro', 'Sin libros en este préstamo.'));
  libros.forEach((d) => {
    const fila = el('div', 'libro');
    const info = el('div');
    info.append(el('div', null, d.tituloTexto || 'Texto #' + d.codt), el('small', null, 'Inv. ' + d.codinv));
    const e = estadoLibro(p, d);
    fila.append(info, badge(e.t, e.c));
    det.appendChild(fila);
  });

  li.append(cab, det);
  return li;
}

/* ---------- arranque ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('servidor').value = leer(CLAVE.servidor) || SERVIDOR_POR_DEFECTO;
  $('btn-entrar').addEventListener('click', entrar);
  $('password').addEventListener('keyup', (e) => { if (e.key === 'Enter') entrar(); });
  $('btn-refrescar').addEventListener('click', cargarPrestamos);
  $('btn-salir').addEventListener('click', () => cerrarSesion());
  if (sesion()) abrirPrestamos(); else mostrar('login');
});
