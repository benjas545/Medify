import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/* En Vercel, los archivos de /api se publican como funciones. Para probarlas con `npm run dev`
   sin instalar nada más, este plugin las atiende también en el servidor local. */
function apiLocal() {
  return {
    name: "api-local",
    configureServer(server) {
      server.middlewares.use("/api/material", async (req, res) => {
        const { default: handler } = await server.ssrLoadModule("/api/material.js");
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
      });
    },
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
