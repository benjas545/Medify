/* Catálogo Medify · contenido base de cada sección editable de la ficha (antes de sumar lo que cambió el equipo).
   Lo usan las pestañas de la ficha y el comparador, así los dos muestran lo mismo.
   Cada ítem: { clave: texto original, titulo, texto?, fuente: "tipo" | "modelo", ... } (ver CLAUDE.md:
   si se cambia un texto base, las ediciones hechas sobre el texto viejo dejan de aplicarse). */
import { ACC_TIPO, MEDIA, SALES, mediaDe, salesKey } from "../data/ventas.js";

const deTipo = (list) => (list || []).map((x) => ({ clave: x, titulo: x, fuente: "tipo" }));
const deModelo = (list) => (list || []).map((x) => ({ clave: x, titulo: x, fuente: "modelo" }));
const paresDe = (list, fuente) => (list || []).map((o) => ({ clave: o[0], titulo: o[0], texto: o[1], fuente }));

/* Guía "Para vender" del tipo de equipo (vacía si no hay) */
const guiaDe = (i) => SALES[salesKey(i)] || { p: "", d: [], v: [], o: [], r: [] };

export function baseDe(seccion, i) {
  const P = guiaDe(i);
  const c = i.com;
  switch (seccion) {
    case "resumen":
      return [{ clave: c.pitch || P.p, titulo: c.pitch || P.p, fuente: c.pitch ? "modelo" : "tipo" }];
    case "preguntas":
      return deTipo(P.d);
    case "destacar":
      return [...deModelo(c.dif), ...deTipo(P.v)];
    /* Lo que dice o pregunta el cliente: objeciones de la guía + preguntas propias del modelo */
    case "objeciones":
      return [...paresDe(P.o, "tipo"), ...paresDe(c.faq, "modelo")];
    case "cerrar":
      return [...deModelo(c.req), ...deTipo(P.r)];
    /* Accesorios: los que valen para todo el tipo de equipo (ACC_TIPO, ej. el chaleco) y los propios del modelo */
    case "accesorios":
      return [
        ...(ACC_TIPO[i.ic] || []).map((a) => ({ clave: a.t, titulo: a.t, importante: Boolean(a.importante), link: a.link || "", fuente: "tipo" })),
        ...deModelo(c.acc),
      ];
    case "media": {
      const delTipo = new Set((MEDIA["tipo:" + i.ic] || []).map((m) => m.archivo));
      return mediaDe(i).map((m) => ({ clave: m.archivo, titulo: m.titulo, texto: m.nota || "", archivoLocal: m.archivo, fuente: delTipo.has(m.archivo) ? "tipo" : "modelo" }));
    }
    default:
      return [];
  }
}
