/* Catálogo Medify · configuración de líneas, tipos de equipo y utilidades comunes */
import { ITEMS, GRP } from "../data/datos.js";

/* Líneas de producto. Para agregar una: entrada acá, variable --c-<línea> en el CSS (claro y oscuro)
   y sumarla a ORDER_COM / ORDER_TEC. */
export const CATS = {
  tra: { name: "Traumatología", color: "var(--c-tra)", desc: "Implantes, instrumental y motores quirúrgicos", ic: "implant" },
  img: { name: "Diagnóstico por imágenes", color: "var(--c-img)", desc: "Rayos X, digitalizadores, arcos en C, tomógrafos, ecografía y endoscopía", ic: "detector" },
  sop: { name: "Soporte y monitoreo", color: "var(--c-sop)", desc: "Monitores, anestesia, capnógrafos, bombas de infusión, oxígeno y máscaras", ic: "monitor" },
  cir: { name: "Cirugía y rehabilitación", color: "var(--c-cir)", desc: "Bisturí ultrasónico, láser de CO₂, colchones térmicos y terapia láser", ic: "usurg" },
  mob: { name: "Mobiliario e iluminación", color: "var(--c-mob)", desc: "Jaulas de internación, camillas, mesas y lámparas cialíticas", ic: "cage" },
  odo: { name: "Odontología", color: "var(--c-odo)", desc: "Unidades dentales, radiología dental y cavitadores", ic: "dental" },
  lab: { name: "Laboratorio clínico", color: "var(--c-lab)", desc: "Agitadores, analizadores de gases y hematológicos, centrífugas y microscopios", ic: "micro" },
};

/* Orden de las líneas en el inicio según el área */
export const ORDER_COM = ["tra", "img", "sop", "cir", "mob", "odo", "lab"];
export const ORDER_TEC = ["img", "sop", "cir", "mob", "odo", "lab", "tra"];
export const lineOrder = (role) => (role === "com" ? ORDER_COM : ORDER_TEC);

/* Tipo de equipo → línea */
export const CAT_OF = {
  implant: "tra", motor: "tra",
  detector: "img", xray: "img", carm: "img", ct: "img", eco: "img", endo: "img",
  anest: "sop", capno: "sop", bomba: "sop", monitor: "sop", o2: "sop", mask: "sop",
  lamp: "mob", cage: "mob", camilla: "mob", mesa: "mob",
  dental: "odo", dentrx: "odo", cav: "odo",
  usurg: "cir", co2: "cir", warm: "cir", laser: "cir",
  agit: "lab", gas: "lab", hema: "lab", centri: "lab", micro: "lab",
};
ITEMS.forEach((i) => (i.cat = CAT_OF[i.ic]));

export const GORD = Object.keys(GRP);

/* Estado de cada ficha: [clase CSS, texto] */
export const ST = {
  real: ["b-real", "Datos reales"],
  ej: ["b-ej", "Ejemplo"],
  pend: ["b-pend", "Pendiente"],
  tec: ["b-tec", "Ficha básica"],
};

export const TABS = { com: ["Para vender", "Especificaciones", "Documentos"], tec: ["Servicio técnico", "Problemas"] };

export const noCmp = (i) => i.st === "pend";
export const tint = (c) => `color-mix(in srgb, ${c} 13%, var(--card))`;
export const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export const byId = (id) => ITEMS.find((x) => x.id === id);

/* Orden de modelos: marca y después modelo (con números en orden natural) */
export const byBrandModel = (a, b) => a.marca.localeCompare(b.marca) || a.modelo.localeCompare(b.modelo, "es", { numeric: true });

/* Destinos de navegación frecuentes */
export const HOME = { view: "home" };
export const toCat = (cat) => ({ view: "cat", cat, grp: null, filter: "all", feats: [] });
export const toGrp = (cat, grp) => ({ view: "cat", cat, grp, filter: "all", feats: [] });

export { ITEMS, GRP };
