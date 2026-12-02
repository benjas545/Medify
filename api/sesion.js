/* Catálogo Medify · función de Vercel: entrar y salir del catálogo (ver api/_sesion.js).
   GET    /api/sesion  → { activo, usuario, rol }   (activo = el ingreso está configurado)
   POST   /api/sesion  → { usuario, clave } → deja la cookie de sesión
   DELETE /api/sesion  → cierra la sesión */
import { comprobar, cookieSalir, cookieSesion, crearSesion, leerSesion, loginActivo } from "./_sesion.js";

const esLocal = (req) => /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(String(req.headers?.host || ""));
const cuerpoJson = (req) => (typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {});
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const activo = loginActivo();

  if (req.method === "GET") {
    const s = await leerSesion(req.headers?.cookie);
    return res.status(200).json({ activo, usuario: s?.usuario || "", rol: s?.rol || "" });
  }

  if (req.method === "POST") {
    if (!activo) return res.status(400).json({ error: "El ingreso con usuario no está configurado." });
    let b;
    try {
      b = cuerpoJson(req);
    } catch {
      b = {};
    }
    const u = comprobar(b.usuario, b.clave);
    if (!u) {
      await esperar(700); // frena a quien prueba contraseñas una tras otra
      return res.status(401).json({ error: "Usuario o contraseña incorrectos." });
    }
    res.setHeader("Set-Cookie", cookieSesion(await crearSesion(u), esLocal(req)));
    return res.status(200).json({ ok: true, usuario: u.usuario, rol: u.rol });
  }

  if (req.method === "DELETE") {
    res.setHeader("Set-Cookie", cookieSalir(esLocal(req)));
    return res.status(200).json({ ok: true });
  }

  res.setHeader("Allow", "GET, POST, DELETE");
  return res.status(405).json({ error: "Método no permitido." });
}
