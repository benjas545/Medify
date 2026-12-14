/* Catálogo Medify · lo que el equipo agrega o edita desde la página (se guarda en el Notion vía /api/material) */
import { SECCIONES } from "./secciones.js";

const API = "/api/material";

/* Archivos: hasta 4 MB (límite de Vercel para pasar por la función) y solo estos formatos */
export const MAX_ARCHIVO = 4 * 1024 * 1024;
export const ACEPTA = ".ogg,.oga,.opus,.mp3,.m4a,.aac,.wav,.mp4,.webm,.mov,.pdf,.png,.jpg,.jpeg,.gif,.webp";
/* Fotos de más de 4 MB (las del celular suelen pesar más): se achican en el navegador antes de subirlas,
   a 2560 px del lado más largo y JPG de buena calidad. Si no es una foto o no se puede achicar, devuelve el mismo archivo. */
export async function achicarImagen(file) {
  if (!file || file.size <= MAX_ARCHIVO || !/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const img = await createImageBitmap(file);
    for (const [lado, calidad] of [[2560, 0.85], [2048, 0.8], [1600, 0.75]]) {
      const k = Math.min(1, lado / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", calidad));
      if (blob && blob.size <= MAX_ARCHIVO) return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    }
  } catch {
    /* el navegador no pudo leer la imagen: se avisa por el tamaño */
  }
  return file;
}

export const pesoLegible =(b) => (b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");

/* Arma una sección de la ficha: contenido base + ediciones y borrados + lo que agregó el equipo.
   base: [{ clave, titulo, texto?, link?, archivo?, fuente: "tipo" | "modelo", ... }]
   Se aplica primero lo que vale para todo el tipo de equipo y después lo de este modelo (que tiene prioridad). */
export function armar(items, { seccion, ficha, base }) {
  const mios = items.filter((m) => m.seccion === seccion && (m.equipo === ficha.id || m.equipo === "tipo:" + ficha.ic || m.equipo === "todos"));
  /* Primero lo de todos los equipos, después lo del tipo y al final lo del modelo (lo más específico manda) */
  const rango = (m) => (m.equipo === "todos" ? 0 : m.equipo.startsWith("tipo:") ? 1 : 2);
  const orden = mios.map((m, k) => [m, k]).sort((a, b) => rango(a[0]) - rango(b[0]) || a[1] - b[1]).map(([m]) => m);
  const lista = base.map((b) => ({ ...b, origen: "base" }));
  for (const m of orden) {
    if (m.accion === "agregar") {
      lista.push({
        clave: m.id,
        id: m.id,
        titulo: m.titulo,
        texto: m.texto,
        link: m.link,
        archivo: m.archivo,
        origen: "equipo",
        autor: m.autor,
        alcance: m.equipo === "todos" ? "todos" : m.equipo.startsWith("tipo:") ? "tipo" : "modelo",
      });
      continue;
    }
    const k = lista.findIndex((x) => x.origen === "base" && x.clave === m.original);
    if (k < 0) continue; // el texto original ya no está en la ficha: la edición no aplica
    if (m.accion === "borrar") lista.splice(k, 1);
    else if (m.accion === "editar")
      lista[k] = {
        ...lista[k],
        titulo: m.titulo,
        texto: SECCIONES[seccion].texto ? m.texto : lista[k].texto,
        link: m.link || lista[k].link,
        editado: m.autor || "equipo",
      };
  }
  return lista;
}

/* Devuelve { estado: "ok" | "off" | "error", items, requiereClave, editor }.
   editor = este navegador puede agregar, editar y sacar (si la función pide clave, tiene que tenerla guardada). */
export async function cargarMaterial() {
  const sin = { items: [], requiereClave: false, editor: false };
  try {
    const r = await fetch(API);
    if (r.status === 503 || r.status === 404) return { estado: "off", ...sin };
    const d = await r.json();
    if (!r.ok) return { estado: "error", ...sin };
    const requiereClave = Boolean(d.requiereClave);
    return { estado: "ok", items: d.items || [], requiereClave, editor: !requiereClave || Boolean(recordar.get("clave")) };
  } catch {
    return { estado: "off", ...sin };
  }
}

/* Link privado para editar: https://medifyweb.vercel.app/#equipo=<clave del equipo>.
   Al abrirlo, la clave queda guardada en este navegador y se saca de la barra de direcciones
   (lo que va después de # no se manda al servidor). Devuelve true si encontró una clave en el link. */
export function claveDelLink() {
  try {
    const m = window.location.hash.match(/^#equipo=(.+)$/);
    if (!m) return false;
    recordar.set("clave", decodeURIComponent(m[1]));
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  } catch {
    return false; /* link mal armado o el navegador no permite guardar */
  }
}

/* Quién entró al catálogo. activo = el ingreso con usuario está configurado; rol: "editor" | "lector" | "" */
export async function cargarSesion() {
  try {
    const r = await fetch("/api/sesion");
    if (!r.ok) return { activo: false, usuario: "", rol: "" };
    return await r.json();
  } catch {
    return { activo: false, usuario: "", rol: "" };
  }
}

/* Cierra la sesión y vuelve a la página de ingreso */
export async function salir() {
  try {
    await fetch("/api/sesion", { method: "DELETE" });
  } finally {
    window.location.reload();
  }
}

const respuesta = async (r, porDefecto) => {
  if (r.status === 413) return { error: "El archivo pesa más de 4 MB. Subilo al Drive y cargá el link." };
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && d.motivo === "sesion") return { error: d.error, sesionVencida: true };
  if (r.status === 401) return { error: "El link para editar cambió. Pedí el link nuevo para seguir editando.", claveMal: true };
  return r.ok ? { ok: true, item: d.item } : { error: d.error || porDefecto };
};

/* Acción nueva (agregar, o editar/borrar un texto base). Devuelve { ok, item } o { error } */
export async function enviar(datos) {
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
    return await respuesta(r, "No se pudo guardar. Probá de nuevo.");
  } catch {
    return { error: "No hay conexión. Probá de nuevo." };
  }
}

/* Agrega un archivo (audio, PDF, imagen o video corto) en una sección de material o carpetas */
export async function enviarArchivo(datos, file) {
  try {
    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream", "x-material": encodeURIComponent(JSON.stringify({ ...datos, archivoNombre: file.name })) },
      body: file,
    });
    return await respuesta(r, "No se pudo subir el archivo. Probá de nuevo.");
  } catch {
    return { error: "No hay conexión. Probá de nuevo." };
  }
}

/* Edita o saca algo que agregó el equipo (accion: "editar" | "borrar") */
export async function modificar(id, datos) {
  try {
    const r = await fetch(`${API}?id=${encodeURIComponent(id)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
    return await respuesta(r, "No se pudo guardar. Probá de nuevo.");
  } catch {
    return { error: "No hay conexión. Probá de nuevo." };
  }
}

/* Nombre y clave se recuerdan en este navegador para no escribirlos cada vez */
export const recordar = {
  get: (k) => {
    try {
      return localStorage.getItem("medify-" + k) || "";
    } catch {
      return "";
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem("medify-" + k, v);
    } catch {
      /* el navegador no permite guardar */
    }
  },
  quitar: (k) => {
    try {
      localStorage.removeItem("medify-" + k);
    } catch {
      /* el navegador no permite guardar */
    }
  },
};
