/* Catálogo Medify · procesos (flujos de bloques) de Comercial y de Servicio técnico.
   Cada proceso es una fila del Notion (secciones procesosCom y procesosTec de lib/secciones.js):
     Título = nombre del proceso
     Texto  = primera línea "Tipo: Ingreso" (o Egreso, u Otro) y después un bloque por línea:
              "1. Recepción del equipo: se registra el número de serie y la falla que cuenta el cliente."
   Así se lee bien también desde el Notion y se puede corregir ahí si hace falta. */

export const TIPOS_PROCESO = [
  { k: "ingreso", nombre: "Ingreso", corto: "IN", ayuda: "Cómo entra: un pedido, una consulta, un equipo a reparar…" },
  { k: "egreso", nombre: "Egreso", corto: "OUT", ayuda: "Cómo sale: una entrega, un envío, la devolución de un equipo…" },
  { k: "otro", nombre: "Otro", corto: "", ayuda: "Cualquier otro proceso del equipo." },
];
export const tipoProceso = (k) => TIPOS_PROCESO.find((t) => t.k === k) || TIPOS_PROCESO[2];

export const MAX_BLOQUES = 15;
export const MAX_TITULO_BLOQUE = 80;
export const MAX_EXPLICACION = 300;

const limpio = (s) => String(s || "").replace(/\s+/g, " ").trim();

/* Texto del Notion → { tipo, bloques: [{ titulo, texto }] } */
export function leerProceso(texto) {
  const lineas = String(texto || "").split(/\r?\n/).map(limpio).filter(Boolean);
  let tipo = "otro";
  const m = lineas[0] && lineas[0].match(/^tipo\s*:\s*(\w+)/i);
  if (m) {
    lineas.shift();
    const t = m[1].toLowerCase();
    tipo = t.startsWith("in") ? "ingreso" : t.startsWith("eg") || t === "out" ? "egreso" : "otro";
  }
  const bloques = lineas.map((l) => {
    const sinNumero = l.replace(/^\d+\s*[.)-]\s*/, "");
    const k = sinNumero.indexOf(":");
    return k > 0 ? { titulo: sinNumero.slice(0, k).trim(), texto: sinNumero.slice(k + 1).trim() } : { titulo: sinNumero, texto: "" };
  });
  return { tipo, bloques };
}

/* { tipo, bloques } → texto para el Notion */
export function escribirProceso({ tipo, bloques }) {
  const lista = bloques
    .map((b) => ({ titulo: limpio(b.titulo).replace(/:/g, " -"), texto: limpio(b.texto) }))
    .filter((b) => b.titulo)
    .map((b, k) => `${k + 1}. ${b.titulo}${b.texto ? ": " + b.texto : ""}`);
  return [`Tipo: ${tipoProceso(tipo).nombre}`, ...lista].join("\n");
}
