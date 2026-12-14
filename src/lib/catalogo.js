/* Catálogo Medify · configuración de líneas, tipos de equipo y utilidades comunes */
import { ITEMS, GRP } from "../data/datos.js";

/* Líneas de producto. Para agregar una: entrada acá, variable --c-<línea> en el CSS (claro y oscuro)
   y sumarla a ORDER_COM / ORDER_TEC. */
export const CATS = {
  tra: { name: "Traumatología", color: "var(--c-tra)", desc: "Motores, sets PRCL y TPLO e instrumental general", ic: "tplo" },
  img: { name: "Diagnóstico por imágenes", color: "var(--c-img)", desc: "Rayos X, digitalizadores, arcos en C, tomógrafos, ecografía, endoscopía e inseminación", ic: "detector" },
  sop: { name: "Soporte y monitoreo", color: "var(--c-sop)", desc: "Monitores, ECG, anestesia, capnógrafos, bombas de infusión, oxígeno y máscaras", ic: "monitor" },
  cir: { name: "Cirugía y rehabilitación", color: "var(--c-cir)", desc: "Bisturíes, láser de CO₂, autoclaves, colchones térmicos y terapia láser", ic: "usurg" },
  mob: { name: "Mobiliario e iluminación", color: "var(--c-mob)", desc: "Jaulas de internación, mesas y lámparas cialíticas", ic: "cage" },
  odo: { name: "Odontología", color: "var(--c-odo)", desc: "Unidades dentales, radiología dental y cavitadores", ic: "dental" },
  lab: { name: "Laboratorio clínico", color: "var(--c-lab)", desc: "Agitadores, analizadores de gases y hematológicos, centrífugas y microscopios", ic: "micro" },
  oft: { name: "Oftalmología", color: "var(--c-oft)", desc: "Tonómetros", ic: "tono" },
  disc: { name: "Productos discontinuados", color: "var(--c-disc)", desc: "Modelos que ya no se venden, con su información de servicio técnico", ic: "disc" },
};

/* Orden de las líneas en el inicio según el área */
export const ORDER_COM = ["tra", "img", "sop", "cir", "mob", "odo", "lab", "oft", "disc"];
export const ORDER_TEC = ["img", "sop", "cir", "mob", "odo", "lab", "oft", "tra", "disc"];
export const lineOrder = (role) => (role === "com" ? ORDER_COM : ORDER_TEC);

/* Tipo de equipo → línea */
export const CAT_OF = {
  motor: "tra", prcl: "tra", tplo: "tra", instr: "tra",
  detector: "img", xray: "img", carm: "img", ct: "img", eco: "img", endo: "img", insem: "img",
  anest: "sop", capno: "sop", bomba: "sop", monitor: "sop", o2: "sop", mask: "sop", ecg: "sop",
  lamp: "mob", cage: "mob", camilla: "mob", mesa: "mob",
  dental: "odo", dentrx: "odo", cav: "odo",
  usurg: "cir", co2: "cir", warm: "cir", laser: "cir", autoclave: "cir",
  agit: "lab", gas: "lab", hema: "lab", centri: "lab", micro: "lab",
  tono: "oft",
};
/* Un modelo con disc:true pasa a "Productos discontinuados" (conserva su tipo de equipo) */
ITEMS.forEach((i) => (i.cat = i.disc ? "disc" : CAT_OF[i.ic]));

export const GORD = Object.keys(GRP);

/* Estado de cada ficha: [clase CSS, texto] */
export const ST = {
  real: ["b-real", "Datos reales"],
  ej: ["b-ej", "Ejemplo"],
  pend: ["b-pend", "Pendiente"],
  tec: ["b-tec", "Ficha básica"],
};

/* Comparador: cuántos modelos se pueden comparar a la vez */
export const MAX_CMP = 4;

/* Pestañas de la ficha por área. Las nuevas van al final: hay links que abren una pestaña por su número
   (Especificaciones = 1 en Comercial, Problemas = 1 en Servicio técnico). */
export const TABS = { com: ["Para vender", "Especificaciones", "Documentos", "Marketing", "Procesos"], tec: ["Servicio técnico", "Problemas", "Procesos"] };

export const tint = (c) => `color-mix(in srgb, ${c} 13%, var(--card))`;
export const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export const byId = (id) => ITEMS.find((x) => x.id === id);

/* Orden de modelos: marca y después modelo (con números en orden natural) */
export const byBrandModel = (a, b) => a.marca.localeCompare(b.marca) || a.modelo.localeCompare(b.modelo, "es", { numeric: true });

/* Orden del catálogo dentro de un tipo de equipo: primero los modelos de PRIMEROS (en ese orden),
   después el resto por marca y modelo, y al final las fichas pendientes.
   Se usa en la lista del tipo, en el índice lateral y en "Modelo anterior / siguiente". */
export const PRIMEROS = ["mars-1417v", "mars-1717v", "venu-1717xv"];
const ST_RANK = { real: 0, tec: 1, ej: 2, pend: 3 };
const lugar = (i) => (PRIMEROS.includes(i.id) ? PRIMEROS.indexOf(i.id) : PRIMEROS.length);
export const byCatalogOrder = (a, b) => (a.st === "pend") - (b.st === "pend") || lugar(a) - lugar(b) || ST_RANK[a.st] - ST_RANK[b.st] || byBrandModel(a, b);

/* Destinos de navegación frecuentes */
export const HOME = { view: "home" };
export const toCat = (cat) => ({ view: "cat", cat, grp: null, filter: "all" });
export const toGrp = (cat, grp) => ({ view: "cat", cat, grp, filter: "all" });

export { ITEMS, GRP };
