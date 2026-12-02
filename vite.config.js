import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/* En Vercel, los archivos de /api se publican como funciones y middleware.js pide el ingreso.
   Para probarlos con `npm run dev` sin instalar nada más, este plugin hace lo mismo en el servidor local. */
function apiLocal() {
  return {
    name: "api-local",
    configureServer(server) {
      /* Igual que middleware.js: sin sesión, la página de ingreso */
      server.middlewares.use(async (req, res, next) => {
        const { LIBRES, leerSesion, loginActivo, paginaIngreso } = await server.ssrLoadModule("/api/_sesion.js");
        const ruta = new URL(req.url, "http://localhost").pathname;
        if (!loginActivo() || LIBRES.includes(ruta) || (await leerSesion(req.headers.cookie))) return next();
        res.statusCode = 401;
        res.setHeader("Cache-Control", "no-store");
        if (ruta.startsWith("/api/")) {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          return res.end(JSON.stringify({ error: "Tu sesión terminó. Volvé a entrar.", motivo: "sesion" }));
        }
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(paginaIngreso());
      });
      for (const fn of ["material", "sesion"]) server.middlewares.use(`/api/${fn}`, atender(server, fn));
    },
  };
}

function atender(server, fn) {
  return async (req, res) => {
    const { default: handler } = await server.ssrLoadModule(`/api/${fn}.js`);
    const url = new URL(req.url, "http://localhost");
    req.query = Object.fromEntries(url.searchParams);
    /* Igual que Vercel: JSON → objeto; archivo (application/octet-stream) → Buffer, sin tocar los bytes */
    const partes = [];
    for await (const chunk of req) partes.push(Buffer.from(chunk));
    const raw = Buffer.concat(partes);
    if (String(req.headers["content-type"] || "").startsWith("application/octet-stream")) req.body = raw;
    else {
      try {
        req.body = raw.length ? JSON.parse(raw.toString("utf8")) : {};
      } catch {
        req.body = {};
      }
    }
    res.status = (c) => ((res.statusCode = c), res);
    res.json = (o) => {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(o));
    };
    await handler(req, res);
  };
}

export default defineConfig(({ mode }) => {
  /* Variables de .env.local (NOTION_TOKEN, etc.) disponibles para la función local; nunca llegan al navegador */
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return {
    plugins: [react(), apiLocal()],
    server: { port: 5173, open: false },
  };
});
