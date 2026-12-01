/* Catálogo Medify · material cargado desde la página (se guarda en el Notion a través de /api/material) */

/* Tipos de material por área, con los textos del formulario */
export const TIPOS = {
  com: [
    { v: "Link", label: "Link (carpeta del Drive, folleto, video…)", titulo: "Qué es", ph: "Ej.: Folleto 2026 en PDF", texto: "Detalle (opcional)", link: true },
    { v: "Archivo", label: "Archivo (audio, PDF, imagen o video corto)", titulo: "Qué es", ph: "Ej.: Pitch de 1 minuto", texto: "Detalle (opcional)", archivo: true },
    { v: "Dato para vender", label: "Dato para vender", titulo: "Título", ph: "Ej.: Ventaja frente a la competencia", texto: "El dato" },
    { v: "Objeción", label: "Objeción y cómo responder", titulo: "Qué dice el cliente", ph: "Ej.: Es muy caro para mi clínica", texto: "Cómo responder" },
  ],
  tec: [
    { v: "Link", label: "Link (carpeta del Drive, manual, video…)", titulo: "Qué es", ph: "Ej.: Video de calibración", texto: "Detalle (opcional)", link: true },
    { v: "Archivo", label: "Archivo (audio, PDF, imagen o video corto)", titulo: "Qué es", ph: "Ej.: Pitch de 1 minuto", texto: "Detalle (opcional)", archivo: true },
    { v: "Consulta resuelta", label: "Consulta resuelta", titulo: "Problema o consulta", ph: "Ej.: No enciende después de un corte de luz", texto: "Solución" },
  ],
};

const API = "/api/material";

/* Archivos: hasta 4 MB (límite de Vercel para pasar por la función) y solo estos formatos */
export const MAX_ARCHIVO = 4 * 1024 * 1024;
export const ACEPTA = ".ogg,.oga,.opus,.mp3,.m4a,.aac,.wav,.mp4,.webm,.mov,.pdf,.png,.jpg,.jpeg,.gif,.webp";
export const pesoLegible = (b) => (b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");

/* Devuelve { estado: "ok" | "off" | "error", items, requiereClave } */
export async function cargarMaterial() {
  try {
    const r = await fetch(API);
    if (r.status === 503 || r.status === 404) return { estado: "off", items: [], requiereClave: false };
    const d = await r.json();
    if (!r.ok) return { estado: "error", items: [], requiereClave: false };
    return { estado: "ok", items: d.items || [], requiereClave: Boolean(d.requiereClave) };
  } catch {
    return { estado: "off", items: [], requiereClave: false };
  }
}

/* Devuelve { ok, item } (el material ya publicado) o { error } */
export async function enviarMaterial(datos) {
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
    const d = await r.json().catch(() => ({}));
    return r.ok ? { ok: true, item: d.item } : { error: d.error || "No se pudo enviar. Probá de nuevo." };
  } catch {
    return { error: "No hay conexión. Probá de nuevo." };
  }
}

/* Sube un archivo con sus datos. Devuelve { ok, item } o { error } */
export async function enviarArchivo(datos, file) {
  try {
    const r = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/octet-stream",
        "x-material": encodeURIComponent(JSON.stringify({ ...datos, archivoNombre: file.name })),
      },
      body: file,
    });
    if (r.status === 413) return { error: "El archivo pesa más de 4 MB. Subilo al Drive y cargá el link." };
    const d = await r.json().catch(() => ({}));
    return r.ok ? { ok: true, item: d.item } : { error: d.error || "No se pudo subir el archivo. Probá de nuevo." };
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
};
