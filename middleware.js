/* Catálogo Medify · middleware de Vercel: corre antes de cada pedido al sitio (páginas, archivos y /api).
   Si el ingreso está configurado (EDITOR_CLAVE o LECTOR_CLAVE en Vercel) y no hay sesión válida,
   muestra la página de ingreso en lugar del catálogo. Todo lo demás está en api/_sesion.js.
   En `npm run dev`, vite.config.js hace lo mismo. */
import { LIBRES, leerSesion, loginActivo, paginaIngreso } from "./api/_sesion.js";

/* Lo mismo que next() de @vercel/functions: deja seguir el pedido sin cambios */
const seguir = () => new Response(null, { headers: { "x-middleware-next": "1" } });

export default async function middleware(request) {
  if (!loginActivo()) return seguir();
  const { pathname } = new URL(request.url);
  if (LIBRES.includes(pathname)) return seguir();
  if (await leerSesion(request.headers.get("cookie"))) return seguir();
  const sinCache = { "Cache-Control": "no-store" };
  if (pathname.startsWith("/api/")) return Response.json({ error: "Tu sesión terminó. Volvé a entrar.", motivo: "sesion" }, { status: 401, headers: sinCache });
  return new Response(paginaIngreso(), { status: 401, headers: { ...sinCache, "Content-Type": "text/html; charset=utf-8" } });
}
