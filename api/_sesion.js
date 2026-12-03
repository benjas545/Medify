/* Catálogo Medify · ingreso con usuario y contraseña (lo usan middleware.js, api/sesion.js y api/material.js).
   Dos usuarios, definidos en las variables de entorno (Vercel → Settings → Environment Variables):
     EDITOR_USUARIO / EDITOR_CLAVE   ve todo y puede agregar, editar y sacar
     LECTOR_USUARIO / LECTOR_CLAVE   solo ve
   Si no hay ninguna clave cargada, el ingreso está apagado y el sitio queda abierto como antes.
   La sesión es una cookie firmada (HMAC) que dura 30 días. La firma sale de las claves (y del NOTION_TOKEN,
   que es secreto): si se cambia una contraseña, todas las sesiones abiertas se cierran solas.
   Usa Web Crypto, que está tanto en Node (npm run dev, funciones) como en el middleware de Vercel. */

export const COOKIE = "medify_sesion";
const DURACION = 30 * 24 * 60 * 60; // segundos

const env = (k) => String(process.env[k] || "").trim();

export const loginActivo = () => Boolean(env("EDITOR_CLAVE") || env("LECTOR_CLAVE"));

function usuarios() {
  return [
    { usuario: env("EDITOR_USUARIO"), clave: env("EDITOR_CLAVE"), rol: "editor" },
    { usuario: env("LECTOR_USUARIO"), clave: env("LECTOR_CLAVE"), rol: "lector" },
  ].filter((u) => u.usuario && u.clave);
}

const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const deB64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function llave() {
  const secreto = ["medify", env("NOTION_TOKEN"), env("EDITOR_USUARIO"), env("EDITOR_CLAVE"), env("LECTOR_USUARIO"), env("LECTOR_CLAVE")].join("|");
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

/* Compara sin cortar en la primera diferencia (no da pistas por el tiempo de respuesta) */
function iguales(a, b) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}

/* Devuelve { usuario, rol } si el usuario y la contraseña son correctos, o null */
export function comprobar(usuario, clave) {
  const u = String(usuario || "").trim().toLowerCase();
  const c = String(clave || "");
  let ok = null;
  for (const x of usuarios()) if (iguales(x.usuario.toLowerCase(), u) & iguales(x.clave, c)) ok = { usuario: x.usuario, rol: x.rol };
  return ok;
}

/* Arma el valor de la cookie: datos.firma */
export async function crearSesion({ usuario, rol }) {
  const datos = b64url(new TextEncoder().encode(JSON.stringify({ u: usuario, r: rol, v: Math.floor(Date.now() / 1000) + DURACION })));
  const firma = b64url(await crypto.subtle.sign("HMAC", await llave(), new TextEncoder().encode(datos)));
  return `${datos}.${firma}`;
}

/* Lee la sesión del encabezado Cookie. Devuelve { usuario, rol } o null (sin sesión, vencida o falsa). */
export async function leerSesion(cookies) {
  if (!loginActivo()) return null;
  const m = String(cookies || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=([A-Za-z0-9_-]+)\\.([A-Za-z0-9_-]+)`));
  if (!m) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await llave(), deB64url(m[2]), new TextEncoder().encode(m[1]));
    if (!ok) return null;
    const d = JSON.parse(new TextDecoder().decode(deB64url(m[1])));
    if (!d.v || d.v < Date.now() / 1000) return null;
    /* El usuario tiene que seguir existiendo con ese rol */
    if (!usuarios().some((x) => x.usuario === d.u && x.rol === d.r)) return null;
    return { usuario: d.u, rol: d.r };
  } catch {
    return null;
  }
}

/* Encabezado Set-Cookie. local = http://localhost (sin Secure, que exige https) */
export const cookieSesion = (valor, local) => `${COOKIE}=${valor}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${DURACION}${local ? "" : "; Secure"}`;
export const cookieSalir = (local) => `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${local ? "" : "; Secure"}`;

/* Rutas que se pueden pedir sin haber entrado */
export const LIBRES = ["/api/sesion", "/favicon.svg", "/robots.txt"];

/* Página de ingreso (se muestra en cualquier dirección del sitio mientras no haya sesión) */
export function paginaIngreso() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#2DB5B3">
<title>Ingresar · Catálogo Medify</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Roboto:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:#F3F8F8;color:#1F2A2B;font:16px/1.45 Roboto,Arial,sans-serif}
main{width:100%;max-width:380px;background:#fff;border:1px solid #DCE8E8;border-radius:16px;padding:32px 28px;box-shadow:0 8px 30px rgba(29,116,114,.08)}
.wm{font:700 30px Montserrat,Arial,sans-serif;color:#1F2A2B;margin:0}
.wm i{font-style:normal;color:#2DB5B3}
.sub{margin:2px 0 24px;color:#1D7472;font:600 13px Montserrat,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase}
label{display:block;font-weight:500;font-size:14px;margin:14px 0 6px}
input{width:100%;padding:11px 12px;border:1px solid #C9DCDC;border-radius:10px;font:inherit}
input:focus{outline:2px solid #2DB5B3;outline-offset:1px;border-color:#2DB5B3}
.pw{position:relative}
.pw input{padding-right:46px}
.ojo{position:absolute;top:50%;right:4px;transform:translateY(-50%);width:38px;height:38px;margin:0;padding:0;display:grid;place-items:center;background:none;border:0;border-radius:8px;color:#5B6B6C;cursor:pointer}
.ojo:hover,.ojo[aria-pressed="true"]{color:#1D7472}
.ojo:focus-visible{outline:2px solid #2DB5B3;outline-offset:1px}
button[type=submit],form>button{width:100%;margin-top:22px;padding:12px;border:0;border-radius:10px;background:#2DB5B3;color:#fff;font:700 15px Montserrat,Arial,sans-serif;cursor:pointer}
button:disabled{opacity:.6;cursor:wait}
.err{min-height:20px;margin:12px 0 0;color:#B3261E;font-size:14px}
.note{margin:18px 0 0;color:#5B6B6C;font-size:13px}
</style>
</head>
<body>
<main>
<p class="wm">medify<i>.</i></p>
<p class="sub">Catálogo interno</p>
<form id="f">
<label for="u">Usuario</label>
<input id="u" name="usuario" autocomplete="username" required autofocus>
<label for="c">Contraseña</label>
<div class="pw">
<input id="c" name="clave" type="password" autocomplete="current-password" required>
<button type="button" id="ver" class="ojo" aria-label="Mostrar contraseña" aria-pressed="false" title="Mostrar contraseña">
<svg id="ojo-ab" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
<svg id="ojo-ce" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style="display:none"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
</button>
</div>
<button>Entrar</button>
<p class="err" id="e" role="alert"></p>
</form>
<p class="note">Si no tenés usuario, pedíselo a quien administra el catálogo.</p>
</main>
<script>
/* Ojito: muestra u oculta la contraseña mientras se escribe */
document.getElementById("ver").addEventListener("click", function () {
  var c = document.getElementById("c"), ver = c.type === "password";
  c.type = ver ? "text" : "password";
  this.setAttribute("aria-pressed", String(ver));
  this.setAttribute("aria-label", ver ? "Ocultar contraseña" : "Mostrar contraseña");
  this.title = this.getAttribute("aria-label");
  document.getElementById("ojo-ab").style.display = ver ? "none" : "";
  document.getElementById("ojo-ce").style.display = ver ? "" : "none";
  c.focus();
});
document.getElementById("f").addEventListener("submit", async function (ev) {
  ev.preventDefault();
  var b = this.querySelector("button"), e = document.getElementById("e");
  b.disabled = true; e.textContent = "";
  try {
    var r = await fetch("/api/sesion", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ usuario: this.usuario.value, clave: this.clave.value }) });
    var d = await r.json().catch(function () { return {}; });
    if (r.ok) return location.reload();
    e.textContent = d.error || "No se pudo entrar. Probá de nuevo.";
  } catch (_) {
    e.textContent = "No hay conexión. Probá de nuevo.";
  }
  b.disabled = false;
});
</script>
</body>
</html>`;
}
