/* Catálogo Medify · función de Vercel: lo que el equipo agrega o edita desde la página, guardado en el Notion.
   GET   /api/material          → todo lo "Publicado" (agregados y ediciones de todas las fichas)
   POST  /api/material          → acción nueva sobre una sección de la ficha, publicada al instante:
                                  agregar (ítem nuevo) · editar / borrar (cambia o esconde un texto que ya estaba).
                                  Con Content-Type application/octet-stream, el cuerpo es un archivo (audio, PDF,
                                  imagen o video corto, hasta 4 MB) y los datos van en el encabezado x-material.
   PATCH /api/material?id=…     → edita o saca algo que agregó el equipo (la fila del Notion).
   Las secciones y sus campos están en src/lib/secciones.js. Para deshacer cualquier cosa desde el Notion:
   Estado → Rechazado (o borrar la fila).

   Variables de entorno (Vercel → Settings → Environment Variables, o .env.local para probar):
   NOTION_TOKEN        clave de la integración del Notion (secreta)
   NOTION_MATERIAL_DB  id de la base "Material del catálogo - Medify"
   EDITOR_* / LECTOR_* usuarios del catálogo (ver api/_sesion.js): con el ingreso activo, solo el editor puede enviar
   MATERIAL_CLAVE      solo si el ingreso no está configurado: clave del link privado para editar */
import { ITEMS, GRP } from "../src/data/datos.js";
import { leerSesion, loginActivo } from "./_sesion.js";
import { SECCIONES, accionesDe, alcancesDe, claveAlcance, seccionDeTipo, seccionPorNombre } from "../src/lib/secciones.js";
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
const ACCION = { agregar: "Agregar", editar: "Editar", borrar: "Borrar" };
const LIM_AUTOR = 60;
const LIM_ORIGINAL = 2000;
const LIM_LINK = 500;

const notion = async (path, body, { method = "POST", version = VERSION } = {}) => {
  const r = await fetch(notionUrl() + path, {
    method,
    headers: {
      Authorization: "Bearer " + process.env.NOTION_TOKEN,
      "Notion-Version": version,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Notion ${r.status}: ${data.message || "error"}`);
  return data;
};

const txt = (p) => (p?.title || p?.rich_text || []).map((t) => t.plain_text).join("");
/* El Notion acepta hasta 2000 caracteres por trozo de texto: los textos largos (procesos) van en varios trozos */
const rich = (s) => (s ? (s.match(/[\s\S]{1,2000}/g) || []).map((c) => ({ type: "text", text: { content: c } })) : []);
/* Máximo del segundo texto según la sección (1600 salvo que la sección permita más) */
const maxTexto = (sec) => Math.max(1600, SECCIONES[sec]?.texto?.max || 0);
const sinGuiones = (id) => String(id || "").replace(/-/g, "").toLowerCase();

/* Una página del Notion → lo que necesita la página del catálogo */
const aItem = (pg) => {
  const p = pg.properties;
  const area = Object.keys(AREAS).find((k) => AREAS[k] === p["Área"]?.select?.name) || "com";
  const f = p["Archivo"]?.files?.[0];
  const accion = Object.keys(ACCION).find((k) => ACCION[k] === p["Acción"]?.select?.name) || "agregar";
  return {
    id: pg.id,
    equipo: txt(p["Equipo"]),
    area,
    seccion: seccionPorNombre(p["Sección"]?.select?.name) || seccionDeTipo(p["Tipo"]?.select?.name, area),
    accion,
    original: txt(p["Original"]),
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
    out.push(...r.results.map(aItem).filter((x) => x.seccion));
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor);
  return out;
}

/* Revisa el contenido de una sección (título, texto y link). Devuelve un mensaje de error o null. */
function revisarContenido(sec, { titulo, texto, link }, { conFuente = false } = {}) {
  const cfg = SECCIONES[sec];
  if (titulo.length < 3) return `Completá «${cfg.titulo.label}» (al menos 3 letras).`;
  if (titulo.length > cfg.titulo.max) return `«${cfg.titulo.label}» es demasiado largo (máximo ${cfg.titulo.max} caracteres).`;
  if (cfg.texto) {
    if (!cfg.texto.opcional && !texto) return `Completá «${cfg.texto.label}».`;
    if (texto.length > cfg.texto.max) return `«${cfg.texto.label}» es demasiado largo (máximo ${cfg.texto.max} caracteres).`;
  } else if (texto) return "Esta sección no lleva un segundo texto.";
  if (link && !cfg.fuente && !cfg.link) return "Esta sección no lleva link.";
  if (link && (link.length > LIM_LINK || !/^https:\/\/[^\s]+$/i.test(link))) return "El link tiene que empezar con https://";
  if (conFuente && cfg.fuente && !link) return "Pegá el link o elegí un archivo.";
  if (rompeReglas(titulo + " " + texto + " " + link)) return "El catálogo no publica contraseñas ni montos de dinero. Sacalos del texto y volvé a enviar.";
  return null;
}

/* Revisa una acción nueva (POST). Devuelve [error, datosLimpios] */
export function validar(b, { conArchivo = false } = {}) {
  const s = (v, max) => String(v ?? "").trim().slice(0, max + 1);
  const ficha = ITEMS.find((i) => i.id === s(b.equipo, 80));
  if (!ficha) return ["El equipo no existe en el catálogo."];
  const seccion = s(b.seccion, 20);
  const cfg = SECCIONES[seccion];
  if (!cfg) return ["Sección no válida."];
  const accion = s(b.accion || "agregar", 10);
  if (!accionesDe(seccion).includes(accion)) return ["Esa acción no se puede hacer en esta sección."];
  const alcance = s(b.alcance || "modelo", 10);
  if (!alcancesDe(seccion).includes(alcance)) return ["Alcance no válido."];
  const d = {
    ficha,
    seccion,
    accion,
    alcance,
    original: s(b.original, LIM_ORIGINAL),
    titulo: s(b.titulo, 700),
    texto: s(b.texto, maxTexto(seccion)),
    link: s(b.link, LIM_LINK),
    autor: s(b.autor, LIM_AUTOR),
  };
  if (!d.autor) return ["Escribí tu nombre."];
  if (d.autor.length > LIM_AUTOR) return ["El nombre es demasiado largo."];
  if (accion === "agregar" && d.original) return ["Para agregar no hace falta el texto original."];
  if (accion !== "agregar" && !d.original) return ["Falta el texto original que se edita o se borra."];
  if (d.original.length > LIM_ORIGINAL) return ["El texto original es demasiado largo."];
  if (conArchivo && (accion !== "agregar" || !cfg.fuente)) return ["Los archivos solo se agregan en las secciones de material o carpetas."];
  if (accion === "borrar") return [null, { ...d, titulo: "", texto: "", link: "" }];
  const error = revisarContenido(seccion, d, { conFuente: accion === "agregar" && !conArchivo });
  if (error) return [error];
  if (conArchivo && d.link) return ["Un archivo no lleva link."];
  return [null, d];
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
  const cfg = SECCIONES[d.seccion];
  const { ficha } = d;
  const props = {
    "Título": { title: rich(d.accion === "borrar" ? "Borrar: " + d.original.slice(0, 120) : d.titulo) },
    Equipo: { rich_text: rich(claveAlcance(ficha, d.alcance)) },
    Modelo: { rich_text: rich(d.alcance === "todos" ? "Todos los equipos" : d.alcance === "tipo" ? `Todos: ${GRP[ficha.ic]}` : `${ficha.marca} ${ficha.modelo}`) },
    /* Las fotos de procesos sirven a las dos áreas: van sin Área */
    "Área": AREAS[cfg.area] ? { select: { name: AREAS[cfg.area] } } : { select: null },
    "Sección": { select: { name: cfg.nombre } },
    "Acción": { select: { name: ACCION[d.accion] } },
    Original: { rich_text: rich(d.original) },
    Link: { url: d.link || null },
    Texto: { rich_text: rich(d.texto) },
    "Cargado por": { rich_text: rich(d.autor) },
    /* Con archivo, la fila queda oculta hasta que el archivo esté adjunto: si algo falla, no aparece rota */
    Estado: { select: { name: d.archivoId ? "Pendiente" : "Publicado" } },
  };
  if (cfg.fuente && d.accion === "agregar") props.Tipo = { select: { name: d.archivoId ? "Archivo" : "Link" } };
  let pg = await notion("/pages", { parent: { database_id: process.env.NOTION_MATERIAL_DB }, properties: props });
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

/* Edita o saca algo que agregó el equipo (una fila de la base del material) */
async function modificar(id, b) {
  const pg = await notion(`/pages/${id}`, null, { method: "GET" });
  if (sinGuiones(pg.parent?.database_id) !== sinGuiones(process.env.NOTION_MATERIAL_DB)) return [404, { error: "No se encontró ese material." }];
  const item = aItem(pg);
  if (item.accion !== "agregar" || !item.seccion) return [400, { error: "Solo se puede modificar lo que agregó el equipo." }];
  const accion = String(b.accion || "");
  if (accion === "borrar") {
    await notion(`/pages/${id}`, { properties: { Estado: { select: { name: "Rechazado" } } } }, { method: "PATCH" });
    return [200, { ok: true }];
  }
  if (accion !== "editar") return [400, { error: "Acción no válida." }];
  const s = (v, max) => String(v ?? "").trim().slice(0, max + 1);
  const d = { titulo: s(b.titulo, 700), texto: s(b.texto, maxTexto(item.seccion)), link: s(b.link, LIM_LINK) };
  /* Un ítem con archivo conserva su archivo: no hace falta link */
  const error = revisarContenido(item.seccion, d, { conFuente: !item.archivo });
  if (error) return [400, { error }];
  const nuevo = await notion(
    `/pages/${id}`,
    { properties: { "Título": { title: rich(d.titulo) }, Texto: { rich_text: rich(d.texto) }, Link: { url: d.link || null } } },
    { method: "PATCH" },
  );
  return [200, { ok: true, item: aItem(nuevo) }];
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

const cuerpoJson = (req) => (typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {});

export default async function handler(req, res) {
  const configurado = Boolean(process.env.NOTION_TOKEN && process.env.NOTION_MATERIAL_DB);
  const requiereClave = Boolean(process.env.MATERIAL_CLAVE);
  if (!configurado) return res.status(503).json({ error: "no-configurado" });
  const login = loginActivo();
  const sesion = login ? await leerSesion(req.headers?.cookie) : null;
  /* Quién puede agregar, editar o sacar. Devuelve [código, respuesta] si no puede, o null. */
  const sinPermiso = (b) => {
    if (login) {
      if (!sesion) return [401, { error: "Tu sesión terminó. Volvé a entrar.", motivo: "sesion" }];
      if (sesion.rol !== "editor") return [403, { error: "Tu usuario solo puede ver el catálogo." }];
      return null;
    }
    if (requiereClave && b.clave !== process.env.MATERIAL_CLAVE) return [401, { error: "La clave del equipo no es correcta.", motivo: "clave" }];
    return null;
  };

  try {
    if (login && !sesion) return res.status(401).json({ error: "Tu sesión terminó. Volvé a entrar.", motivo: "sesion" });
    if (req.method === "GET") {
      res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
      return res.status(200).json({ items: await listar(), requiereClave: !login && requiereClave });
    }

    if (req.method === "PATCH") {
      const id = String(req.query?.id || "");
      if (!/^[0-9a-f-]{32,36}$/i.test(id)) return res.status(400).json({ error: "Falta el material a modificar." });
      const b = cuerpoJson(req);
      const no = sinPermiso(b);
      if (no) return res.status(no[0]).json(no[1]);
      const [code, out] = await modificar(id, b);
      return res.status(code).json(out);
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
      } else b = cuerpoJson(req);
      if (b.web) return res.status(200).json({ ok: true }); // campo trampa: lo completan solo los robots
      const no = sinPermiso(b);
      if (no) return res.status(no[0]).json(no[1]);
      const [error, d] = validar(b, { conArchivo: esArchivo });
      if (error) return res.status(400).json({ error });
      if (esArchivo) {
        if (!buf || !buf.length) return res.status(400).json({ error: "Elegí un archivo." });
        if (buf.length > MAX_ARCHIVO) return res.status(413).json({ error: "El archivo pesa más de 4 MB. Subilo al Drive y cargá el link." });
        const nombre = limpiarNombre(b.archivoNombre);
        const ext = (nombre.match(/\.([a-z0-9]+)$/i) || [])[1]?.toLowerCase();
        if (!ext || !MIME[ext])
          return res.status(400).json({ error: "Ese tipo de archivo no se puede subir. Usá audio (.ogg, .mp3, .m4a), PDF, imagen o video corto (.mp4)." });
        d.archivoId = await subirArchivo(buf, nombre, MIME[ext]);
        d.archivoNombre = nombre;
      }
      const pg = await guardar(d);
      return res.status(201).json({ ok: true, item: aItem(pg) });
    }

    res.setHeader("Allow", "GET, POST, PATCH");
    return res.status(405).json({ error: "Método no permitido." });
  } catch (e) {
    console.error(e);
    if (/Notion 40[13]/.test(e.message))
      return res.status(502).json({
        error: "El Notion no dio permiso. Revisá que la integración tenga «Leer», «Insertar» y «Actualizar contenido», y acceso a la base del material.",
      });
    if (/Notion 404/.test(e.message)) return res.status(404).json({ error: "No se encontró ese material en el Notion." });
    return res.status(502).json({ error: "No se pudo conectar con el Notion. Probá de nuevo en un rato." });
  }
}
