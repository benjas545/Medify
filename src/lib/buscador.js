/* Catálogo Medify · buscador: sinónimos, tolerancia a errores de tipeo e índice de texto por ficha */
import { ITEMS, CATS, norm } from "./catalogo.js";
import { comFacts, mediaDe } from "../data/ventas.js";

/* Sinónimos: la palabra buscada también encuentra estas */
const SYN = {
  placa: ["detector", "digitalizador", "panel", "placas"], panel: ["detector", "digitalizador"], detector: ["digitalizador", "panel"],
  digitalizador: ["detector"], dr: ["digitalizador", "detector"],
  inalambrico: ["wi-fi", "wifi"], wifi: ["wi-fi"], "wi-fi": ["wifi"], cable: ["con cable", "ethernet", "gigabit"], rx: ["rayos"],
  radiografia: ["rayos", "digitalizador", "detector"],
  eco: ["ecografo"], ecografia: ["ecografo"], implante: ["implantes", "placa", "tornillo"], cruzado: ["tplo"], ligamento: ["tplo"],
  rodilla: ["tplo"], fractura: ["fracturas", "placas"],
  sierra: ["motor", "biradial"], taladro: ["motor"], gato: ["gatos"], perro: ["perros"], caballo: ["equino", "equinos"], equino: ["equinos"],
  manual: ["manuales"], calibrar: ["calibracion", "offset", "ganancia"], calibracion: ["offset", "ganancia"], error: ["codigos", "problema"],
  "17x17": ["17×17"], "14x17": ["14×17"],
  titanio: ["ti-6al-4v"], acero: ["316l"], conecta: ["conectar", "wi-fi", "red"], exportar: ["exporta", "guardar"], licencia: ["registrar"],
};

/* Palabras vacías que se ignoran */
export const STOP = new Set(["no", "de", "la", "el", "en", "y", "con", "para", "que", "se", "un", "una", "los", "las", "del", "al", "por", "es", "lo", "mi", "me"]);

export const queryWords = (q) => norm(q).split(/\s+/).filter((w) => w.length >= 2 && !STOP.has(w));

/* Distancia de Levenshtein (corta en 9 si los largos difieren mucho) */
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/* ¿La palabra aparece en el texto? (sinónimos + errores de tipeo en palabras de 6 letras o más) */
export function wordHit(w, txt) {
  const alts = [w, ...(SYN[w] || []).map(norm)];
  if (alts.some((a) => txt.includes(a))) return true;
  if (w.length >= 6) {
    const lim = w.length >= 9 ? 2 : 1;
    return txt.split(/[^a-z0-9µ×-]+/).some((tok) => tok.length >= 5 && tok[0] === w[0] && lev(w, tok) <= lim);
  }
  return false;
}

/* Campos buscables de una ficha. role/tab indican dónde abrirla si la coincidencia está ahí. */
function fields(i) {
  const f = [];
  const add = (role, tab, where, txt) => f.push({ role, tab, where, txt, n: norm(txt) });
  add(null, 0, "Nombre", [i.equipo, i.marca, i.modelo, CATS[i.cat].name, ...i.chips].join(" · "));
  if (i.st === "pend") return f;
  const c = i.com, t = i.tec;
  add("com", 0, "Descripción", c.pitch);
  c.specs.forEach((s) => add("com", 1, "Especificaciones", s[0] + ": " + s[1]));
  comFacts(i).forEach((x) => add("com", 1, "Datos que pide el cliente", x.t + " · " + x.s.join(" ")));
  (t.sd || []).forEach((x) => add("com", 2, "Documentos", x[1] + " (carpeta del Drive)"));
  add("com", 0, "Para quién", c.para);
  c.dif.forEach((d) => add("com", 0, "Diferenciales", d));
  c.req.forEach((d) => add("com", 0, "Antes de vender", d));
  c.acc.forEach((d) => add("com", 0, "Accesorios", d));
  c.faq.forEach((q) => add("com", 0, "Preguntas del cliente", q[0] + " " + q[1]));
  mediaDe(i).forEach((m) => add("com", 0, "Material de venta", m.titulo + (m.nota ? " · " + m.nota : "")));
  t.prob.forEach((p, k) => {
    add("tec", 1, "Problemas", p.t ? p.t + " · " + p.s.join(" ") : p[0] + " · " + p[1] + " · " + p[2]);
    f[f.length - 1].k = k;
  });
  (t.sd || []).forEach((x) => add("tec", 0, "Servicio técnico", x[1] + " (carpeta del Drive)"));
  return f;
}

export const IDX = ITEMS.map((i) => ({ i, f: fields(i) }));

/* El campo que mejor explica la coincidencia (prioriza el área actual) */
export function bestField(f, words, role) {
  const o = f
    .slice(1)
    .map((x) => ({ x, s: words.filter((w) => wordHit(w, x.n)).length * 2 + (x.role === role ? 1 : 0) }))
    .filter((o) => o.s > 1)
    .sort((p, q) => q.s - p.s)[0];
  return o ? o.x : null;
}

/* Recorta el texto y devuelve partes [texto, resaltado?] para marcar las palabras buscadas */
export function snippetParts(txt, q) {
  const t = txt.length > 110 ? txt.slice(0, 107) + "…" : txt;
  const n = norm(t);
  const marks = [];
  norm(q)
    .split(/\s+/)
    .filter((w) => w.length >= 3)
    .forEach((w) => {
      const k = n.indexOf(w);
      if (k >= 0 && !marks.some(([a, b]) => k < b && k + w.length > a)) marks.push([k, k + w.length]);
    });
  marks.sort((a, b) => a[0] - b[0]);
  const out = [];
  let p = 0;
  marks.forEach(([a, b]) => {
    if (a > p) out.push([t.slice(p, a), false]);
    out.push([t.slice(a, b), true]);
    p = b;
  });
  if (p < t.length) out.push([t.slice(p), false]);
  return out;
}
