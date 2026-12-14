/* Catálogo Medify · contenido base de cada sección editable de la ficha (antes de sumar lo que cambió el equipo).
   Lo usan las pestañas de la ficha y el comparador, así los dos muestran lo mismo.
   Cada ítem: { clave: texto original, titulo, texto?, fuente: "tipo" | "modelo", ... } (ver CLAUDE.md:
   si se cambia un texto base, las ediciones hechas sobre el texto viejo dejan de aplicarse). */
import { ACC_TIPO, MEDIA, SALES, mediaDe, salesKey } from "../data/ventas.js";
import { armar } from "./material.js";
import { ordenarDatos } from "./fichaTecnica.js";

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
    /* Especificaciones: [dato, valor] de la ficha */
    case "specs":
      return c.specs.map((s) => ({ clave: s[0], titulo: s[0], texto: s[1], fuente: "modelo" }));
    case "media": {
      const delTipo = new Set((MEDIA["tipo:" + i.ic] || []).map((m) => m.archivo));
      return mediaDe(i).map((m) => ({ clave: m.archivo, titulo: m.titulo, texto: m.nota || "", archivoLocal: m.archivo, fuente: delTipo.has(m.archivo) ? "tipo" : "modelo" }));
    }
    default:
      return [];
  }
}

/* Cuántos ítems cargó el equipo en una sección que no tiene contenido base (Marketing, Procesos) */
export const cuantosDe = (seccion, i, material) => (material && material.estado === "ok" ? armar(material.items, { seccion, ficha: i, base: [] }).length : 0);

/* Especificaciones de un modelo tal como se ven en la página: las de la ficha + lo que cargó o corrigió el equipo,
   en el orden de la lista del tipo (lib/fichaTecnica.js). material = el de useApp(). */
export function specsDe(i, material) {
  const base = baseDe("specs", i);
  const lista = material && material.estado === "ok" ? armar(material.items, { seccion: "specs", ficha: i, base }) : base.map((b) => ({ ...b, origen: "base" }));
  return ordenarDatos(lista, i.ic);
}
