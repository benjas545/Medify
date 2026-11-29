/* Catálogo Medify · glosario base y términos agregados por el usuario (se guardan en este navegador) */

export const GLOSS_BASE = [
  ["AED", "Detección automática de exposición: el detector detecta solo cuándo llega la radiación, sin cable al generador. Permite digitalizar equipos analógicos."],
  ["CsI", "Yoduro de cesio. Centelleador que crece en columnas: imagen más nítida y mejor aprovechamiento de la dosis. Más caro que el GOS."],
  ["GOS", "Oxisulfuro de gadolinio. Centelleador en polvo: más económico y robusto, algo menos eficiente que el CsI."],
  ["DQE", "Eficiencia cuántica de detección: cuánto aprovecha el detector la dosis que recibe. Más alto = misma imagen con menos radiación."],
  ["MTF", "Función de transferencia de modulación: mide la nitidez del detector según el nivel de detalle."],
  ["lp/mm", "Pares de líneas por milímetro: la resolución espacial máxima. Más alto = se distinguen detalles más finos."],
  ["16 bits", "Cada píxel puede tomar 65.536 niveles de gris: alcanza para ver hueso y tejido blando en la misma imagen."],
  ["CR", "Radiografía computada: placas de fósforo que después se leen en un equipo lector. El paso previo al DR."],
  ["DR", "Radiografía digital directa: un detector de panel plano entrega la imagen en segundos, sin lector."],
  ["Bucky", "Bandeja debajo de la mesa de rayos que aloja la grilla y el casete o detector."],
  ["Retrofit", "Digitalizar un equipo de rayos que ya existe, sin cambiarlo."],
  ["ISO 4090", "Medidas estándar de casete radiográfico: un detector con este formato entra en los Bucky existentes."],
  ["TPLO", "Osteotomía de nivelación de la meseta tibial: la cirugía más usada para la ruptura del ligamento cruzado en perros."],
  ["biradial", "Sierra biradial: sierra de hoja curva que hace el corte en arco de la TPLO."],
  ["bloqueada", "Placa bloqueada: los tornillos se enroscan en la placa y forman una estructura rígida; sirve en hueso de mala calidad."],
  ["316L", "Acero inoxidable de grado implante. Económico y se puede moldear en quirófano."],
  ["Ti-6Al-4V", "Aleación de titanio de grado implante: más biocompatible y menos rígida que el acero."],
  ["transferencia aséptica", "Técnica para colocar una batería no estéril dentro de una carcasa estéril sin contaminarla."],
  ["IPX1", "Grado de protección contra el agua: resiste goteo vertical. Más alto el número, más protección."],
  ["Gigabit", "Conexión de red por cable de 1 Gb/s, la que usan los detectores con cable."],
  ["DICOM", "Formato estándar de las imágenes médicas: permite verlas y archivarlas en cualquier sistema compatible."],
  ["Wi-Fi", "Conexión inalámbrica. Los detectores Mars usan doble banda (2,4 y 5 GHz)."],
];

const KEY = "medify-glosario";

export function loadUserTerms() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") || [];
  } catch {
    return [];
  }
}

export function saveUserTerms(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/* Lista completa: [término, significado, esDelUsuario?] */
export const buildGloss = (user) => [...GLOSS_BASE, ...user.map((g) => [g[0], g[1], 1])];

/* Expresión que encuentra cualquier término como palabra completa */
export function buildGlossRegex(gloss) {
  const terms = gloss
    .map((g) => g[0])
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"));
  return new RegExp("(?<![\\wÀ-ÿ])(" + terms.join("|") + ")(?![\\wÀ-ÿ])", "gi");
}
