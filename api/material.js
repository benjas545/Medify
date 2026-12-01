/* Catálogo Medify · función de Vercel: material cargado desde la página, guardado en el Notion.
   GET  /api/material  → lista del material "Publicado" (todas las fichas)
   POST /api/material  → guarda un envío nuevo ya "Publicado": aparece en el catálogo sin revisión.
                         Para corregirlo se edita en el Notion; para sacarlo, se pasa a "Rechazado" o se borra.

   Variables de entorno (Vercel → Settings → Environment Variables, o .env.local para probar):
   NOTION_TOKEN        clave de la integración del Notion (secreta)
   NOTION_MATERIAL_DB  id de la base "Material del catálogo - Medify"
   MATERIAL_CLAVE      opcional: clave del equipo que se pide para enviar material */
import { ITEMS } from "../src/data/datos.js";
import { rompeReglas } from "./_reglas.js";

/* NOTION_API_URL solo se usa en pruebas, para apuntar a un Notion falso */
const notionUrl = () => process.env.NOTION_API_URL || "https://api.notion.com/v1";
const VERSION = "2022-06-28";

export const AREAS = { com: "Comercial", tec: "Servicio técnico" };
export const TIPOS = {
  com: ["Link", "Dato para vender", "Objeción"],
  tec: ["Link", "Consulta resuelta"],
};
const LIM = { titulo: 140, texto: 1500, link: 500, autor: 60 };

const notion = async (path, body) => {
  const r = await fetch(notionUrl() + path, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.NOTION_TOKEN,
      "Notion-Version": VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Notion ${r.status}: ${data.message || "error"}`);
  return data;
};

const txt = (p) => (p?.title || p?.rich_text || []).map((t) => t.plain_text).join("");
const rich = (s) => (s ? [{ type: "text", text: { content: s } }] : []);

/* Una página del Notion → lo que necesita la página del catálogo */
const aItem = (pg) => {
  const p = pg.properties;
  const area = Object.keys(AREAS).find((k) => AREAS[k] === p["Área"]?.select?.name);
  return {
    id: pg.id,
    equipo: txt(p["Equipo"]),
    area: area || "com",
    tipo: p["Tipo"]?.select?.name || "Link",
    titulo: txt(p["Título"]),
    texto: txt(p["Texto"]),
    link: p["Link"]?.url || "",
    autor: txt(p["Cargado por"]),
    fecha: pg.created_time,
  };
};

async function listar() {
  const out = [];
  let cursor;
  do {
    const r = await notion(`/databases/${process.env.NOTION_MATERIAL_DB}/query`, {
      filter: { property: "Estado", select: { equals: "Publicado" } },
      sorts: [{ timestamp: "created_time", direction: "ascending" }],
      page_size: 100,
      ...(cursor ? { start_cursor: cursor } : {}),
    });
    out.push(...r.results.map(aItem));
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor);
  return out;
}

/* Revisa un envío. Devuelve [error, datosLimpios] */
export function validar(b) {
  const s = (v, max) => String(v ?? "").trim().slice(0, max + 1);
  const d = {
    equipo: s(b.equipo, 80),
    area: s(b.area, 5),
    tipo: s(b.tipo, 40),
    titulo: s(b.titulo, LIM.titulo),
    texto: s(b.texto, LIM.texto),
    link: s(b.link, LIM.link),
    autor: s(b.autor, LIM.autor),
  };
  const item = ITEMS.find((i) => i.id === d.equipo);
  if (!item) return ["El equipo no existe en el catálogo."];
  if (!AREAS[d.area]) return ["Área no válida."];
  if (!TIPOS[d.area].includes(d.tipo)) return ["Tipo de material no válido."];
  if (d.titulo.length < 3) return ["Escribí un título (al menos 3 letras)."];
  if (!d.autor) return ["Escribí tu nombre."];
  for (const k of ["titulo", "texto", "link", "autor"]) if (d[k].length > LIM[k]) return [`El campo es demasiado largo (máximo ${LIM[k]} caracteres).`];
  if (d.tipo === "Link" && !d.link) return ["Pegá el link."];
  if (d.link && !/^https:\/\/[^\s]+$/i.test(d.link)) return ["El link tiene que empezar con https://"];
  if (d.tipo !== "Link" && !d.texto) return ["Completá el texto."];
  if (rompeReglas(d.titulo + " " + d.texto + " " + d.link))
    return ["El catálogo no publica contraseñas ni montos de dinero. Sacalos del texto y volvé a enviar."];
  return [null, { ...d, modelo: `${item.marca} ${item.modelo}` }];
}

async function guardar(d) {
  const pg = await notion("/pages", {
    parent: { database_id: process.env.NOTION_MATERIAL_DB },
    properties: {
      "Título": { title: rich(d.titulo) },
      Equipo: { rich_text: rich(d.equipo) },
      Modelo: { rich_text: rich(d.modelo) },
      "Área": { select: { name: AREAS[d.area] } },
      Tipo: { select: { name: d.tipo } },
      Link: { url: d.link || null },
      Texto: { rich_text: rich(d.texto) },
      "Cargado por": { rich_text: rich(d.autor) },
      Estado: { select: { name: "Publicado" } },
    },
  });
  return pg.id;
}

export default async function handler(req, res) {
  const configurado = Boolean(process.env.NOTION_TOKEN && process.env.NOTION_MATERIAL_DB);
  const requiereClave = Boolean(process.env.MATERIAL_CLAVE);
  if (!configurado) return res.status(503).json({ error: "no-configurado" });

  try {
    if (req.method === "GET") {
      res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
      return res.status(200).json({ items: await listar(), requiereClave });
    }
    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      if (b.web) return res.status(200).json({ ok: true }); // campo trampa: lo completan solo los robots
      if (requiereClave && b.clave !== process.env.MATERIAL_CLAVE) return res.status(401).json({ error: "La clave del equipo no es correcta." });
      const [error, d] = validar(b);
      if (error) return res.status(400).json({ error });
      const id = await guardar(d);
      return res.status(201).json({ ok: true, item: { id, equipo: d.equipo, area: d.area, tipo: d.tipo, titulo: d.titulo, texto: d.texto, link: d.link, autor: d.autor, fecha: new Date().toISOString() } });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Método no permitido." });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "No se pudo conectar con el Notion. Probá de nuevo en un rato." });
  }
}
