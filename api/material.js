/* Catálogo Medify · función de Vercel: material cargado desde la página, guardado en el Notion.
   GET  /api/material  → lista del material "Publicado" (todas las fichas)
   POST /api/material  → guarda un envío nuevo ya "Publicado": aparece en el catálogo sin revisión.
                         Para corregirlo se edita en el Notion; para sacarlo, se pasa a "Rechazado" o se borra.
                         Con Content-Type application/octet-stream, el cuerpo es un archivo (audio, PDF, imagen
                         o video corto, hasta 4 MB) y los datos van en el encabezado x-material (JSON codificado).

   Variables de entorno (Vercel → Settings → Environment Variables, o .env.local para probar):
   NOTION_TOKEN        clave de la integración del Notion (secreta)
   NOTION_MATERIAL_DB  id de la base "Material del catálogo - Medify"
   MATERIAL_CLAVE      opcional: clave del equipo que se pide para enviar material */
import { ITEMS } from "../src/data/datos.js";
import { rompeReglas } from "./_reglas.js";

/* NOTION_API_URL solo se usa en pruebas, para apuntar a un Notion falso */
const notionUrl = () => process.env.NOTION_API_URL || "https://api.notion.com/v1";
const VERSION = "2022-06-28";
/* La subida de archivos del Notion requiere una versión más nueva de la API: solo se usa para esas llamadas */
const VERSION_ARCHIVOS = "2026-03-11";

/* Vercel no deja pasar cuerpos de más de 4,5 MB a una función: el límite real de un archivo es 4 MB */
export const MAX_ARCHIVO = 4 * 1024 * 1024;
/* Extensiones aceptadas → tipo que se le declara al Notion (el .ogg va como audio, que es como lo acepta el Notion) */
const MIME = {
  ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/ogg", mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", wav: "audio/wav",
  mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime",
  pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp",
};

export const AREAS = { com: "Comercial", tec: "Servicio técnico" };
export const TIPOS = {
  com: ["Link", "Archivo", "Dato para vender", "Objeción"],
  tec: ["Link", "Archivo", "Consulta resuelta"],
};
const LIM = { titulo: 140, texto: 1500, link: 500, autor: 60 };
const LIM_TEXTO_ARCHIVO = 500; // con archivo, los datos viajan en un encabezado: el detalle es más corto

const notion = async (path, body, { method = "POST", version = VERSION } = {}) => {
  const r = await fetch(notionUrl() + path, {
    method,
    headers: {
      Authorization: "Bearer " + process.env.NOTION_TOKEN,
      "Notion-Version": version,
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
  const f = p["Archivo"]?.files?.[0];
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
    /* Los archivos del Notion vienen con un link temporal (dura 1 hora); la página lo pide de nuevo al recargar */
    archivo: f ? { url: f.file?.url || f.external?.url || "", nombre: f.name || "" } : null,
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
  if (d.tipo === "Archivo" && d.link) return ["Un archivo no lleva link."];
  if (d.tipo === "Archivo" && d.texto.length > LIM_TEXTO_ARCHIVO) return [`El detalle es demasiado largo (máximo ${LIM_TEXTO_ARCHIVO} caracteres).`];
  if (d.link && !/^https:\/\/[^\s]+$/i.test(d.link)) return ["El link tiene que empezar con https://"];
  if (d.tipo !== "Link" && d.tipo !== "Archivo" && !d.texto) return ["Completá el texto."];
  if (rompeReglas(d.titulo + " " + d.texto + " " + d.link))
    return ["El catálogo no publica contraseñas ni montos de dinero. Sacalos del texto y volvé a enviar."];
  return [null, { ...d, modelo: `${item.marca} ${item.modelo}` }];
}

/* Sube el archivo al Notion (crear la subida + enviar el contenido). Devuelve el id de la subida. */
async function subirArchivo(buf, nombre, mime) {
  const up = await notion("/file_uploads", { filename: nombre, content_type: mime }, { version: VERSION_ARCHIVOS });
  const form = new FormData();
  form.append("file", new Blob([buf], { type: mime }), nombre);
  const r = await fetch(`${notionUrl()}/file_uploads/${up.id}/send`, {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.NOTION_TOKEN, "Notion-Version": VERSION_ARCHIVOS },
    body: form,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Notion ${r.status}: ${data.message || "error al subir el archivo"}`);
  return up.id;
}

async function guardar(d) {
  let pg = await notion("/pages", {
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
      /* Con archivo, la fila queda oculta hasta que el archivo esté adjunto: si algo falla, no aparece rota */
      Estado: { select: { name: d.archivoId ? "Pendiente" : "Publicado" } },
    },
  });
  if (d.archivoId) {
    pg = await notion(
      `/pages/${pg.id}`,
      {
        properties: {
          Archivo: { files: [{ type: "file_upload", file_upload: { id: d.archivoId }, name: d.archivoNombre }] },
          Estado: { select: { name: "Publicado" } },
        },
      },
      { method: "PATCH", version: VERSION_ARCHIVOS },
    );
  }
  return pg;
}

/* Cuerpo binario del pedido (Vercel ya lo entrega como Buffer; en local se lee del stream) */
async function cuerpoBinario(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (req.body instanceof Uint8Array) return Buffer.from(req.body);
  const partes = [];
  for await (const c of req) partes.push(Buffer.from(c));
  return Buffer.concat(partes);
}

/* Nombre de archivo seguro: sin carpetas, tildes ni caracteres raros, y con su extensión */
const limpiarNombre = (n) =>
  String(n || "archivo")
    .split(/[\\/]/)
    .pop()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w.\- ]+/g, "")
    .trim()
    .slice(-120) || "archivo";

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
      const esArchivo = String(req.headers?.["content-type"] || "").startsWith("application/octet-stream");
      let b;
      let buf = null;
      if (esArchivo) {
        try {
          b = JSON.parse(decodeURIComponent(req.headers["x-material"] || "%7B%7D"));
        } catch {
          return res.status(400).json({ error: "Faltan los datos del archivo." });
        }
        buf = await cuerpoBinario(req);
      } else b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      if (b.web) return res.status(200).json({ ok: true }); // campo trampa: lo completan solo los robots
      if (requiereClave && b.clave !== process.env.MATERIAL_CLAVE) return res.status(401).json({ error: "La clave del equipo no es correcta." });
      const [error, d] = validar(b);
      if (error) return res.status(400).json({ error });
      if (d.tipo === "Archivo") {
        if (!buf || !buf.length) return res.status(400).json({ error: "Elegí un archivo." });
        if (buf.length > MAX_ARCHIVO) return res.status(413).json({ error: "El archivo pesa más de 4 MB. Subilo al Drive y cargá el link." });
        const nombre = limpiarNombre(b.archivoNombre);
        const ext = (nombre.match(/\.([a-z0-9]+)$/i) || [])[1]?.toLowerCase();
        if (!ext || !MIME[ext])
          return res.status(400).json({ error: "Ese tipo de archivo no se puede subir. Usá audio (.ogg, .mp3, .m4a), PDF, imagen o video corto (.mp4)." });
        d.archivoId = await subirArchivo(buf, nombre, MIME[ext]);
        d.archivoNombre = nombre;
      } else if (buf) return res.status(400).json({ error: "Para subir un archivo, elegí el tipo Archivo." });
      const pg = await guardar(d);
      return res.status(201).json({ ok: true, item: aItem(pg) });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Método no permitido." });
  } catch (e) {
    console.error(e);
    if (/Notion 40[13]/.test(e.message))
      return res.status(502).json({
        error: "El Notion no dio permiso. Revisá que la integración tenga «Leer», «Insertar» y «Actualizar contenido», y acceso a la base del material.",
      });
    return res.status(502).json({ error: "No se pudo conectar con el Notion. Probá de nuevo en un rato." });
  }
}
