/* Catálogo Medify · equipos que están en la oficina (pantalla "Oficina").
   Sigue el documento de Posventa "Proceso: Ingreso de equipos a oficina": cada unidad se controla con su checklist,
   se registran el encargado y los números de serie, y las unidades de una misma carga se agrupan por ingreso
   (n° de importación) para la verificación final y el mail de cierre.
   Cada unidad es una fila del Notion (sección "oficina" de lib/secciones.js):
     Equipo = id de la ficha · Título = n° de serie (SN) del equipo o algo que la identifique
     Texto  = "Estado: Por verificar"
              "Ingreso: 123AR"                (opcional)
              "Encargado: Nombre"             (opcional)
              "SN transductor: …"             (opcional)
              "SN batería: …"                 (opcional)
              "Checklist: KRKU10"             (opcional: código del checklist en el Excel)
              "Observaciones: …"              (opcional: lo que hay que saber de la unidad)
              "Tareas:"
              "[x] Buscar el checklist del equipo"
              "[ ] Verificar y marcar todos los componentes"
              "Seguimiento:"
              "14/12/2026 (Ana): Pasó a Reparar"
              "15/12/2026 (Ana): Se pidió la placa de batería"
   Así se lee bien también desde el Notion y se puede corregir ahí si hace falta. */

/* Estados, en el orden en que avanza una unidad. "salio" pasa al historial (no se ve en la lista principal).
   cierra = estados que exigen todas las tareas tildadas ("si falta alguna casilla, el ingreso se considera incompleto"). */
export const ESTADOS = [
  { k: "verificar", nombre: "Por verificar", ayuda: "Está en la zona de ingreso y falta controlarlo con su checklist. El ingreso se completa dentro de las 24 horas del arribo." },
  { k: "nc", nombre: "No conformidad", ayuda: "Falta algo o hay una observación relevante: se avisa por mail a Posventa para abrir la No Conformidad (NC).", obs: true },
  { k: "reparar", nombre: "Reparar", ayuda: "Tiene una falla confirmada que hay que arreglar.", obs: true },
  { k: "repuesto", nombre: "Esperando repuesto", ayuda: "La reparación está frenada hasta que llegue una pieza.", obs: true },
  { k: "verificado", nombre: "Verificado", ayuda: "Checklist completo (todas las casillas marcadas) y caja cerrada otra vez.", cierra: true },
  { k: "salio", nombre: "En depósito o entregado", ayuda: "Ingreso cerrado y ubicado en el depósito, o ya salió de la oficina. Queda en el historial.", cierra: true },
];
export const estadoDe = (k) => ESTADOS.find((e) => e.k === k) || ESTADOS[0];

/* Pasos por unidad del documento de Posventa (puntos 4.1 a 4.3): se proponen como tareas al cargar una unidad */
export const TAREAS_INGRESO = [
  "Buscar el checklist del equipo en el Excel «Checklist de ingreso»",
  "Registrar el encargado y el SN (y el del transductor y la batería, si vienen)",
  "Abrir la caja cuidando el embalaje y marcar todos los componentes del checklist",
  "Exportar el checklist en PDF a LOGÍSTICA › INGRESOS",
  "Imprimir el checklist y ponerlo en el sobre",
  "Reubicar todo en la caja como venía y cerrar el embalaje",
];

export const MAX_TAREAS = 12;
export const MAX_TAREA = 120;
export const MAX_OBS = 600;
export const MAX_DATO = 60;
export const MAX_NOVEDAD = 200;
const MAX_TEXTO = 3900; // el límite de la sección es 4000: si el seguimiento lo pasa, se borran las novedades más viejas

/* Novedad del seguimiento: "14/12/2026 (Ana): texto" */
const NOVEDAD = /^\s*(\d{1,2}\/\d{1,2}\/\d{4})\s*\(([^)]*)\)\s*:\s*(.+)$/;
export const hoy = () => new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });
export const novedad = (texto, autor) => ({ fecha: hoy(), autor: limpio(autor).replace(/[()]/g, "") || "Equipo", texto: limpio(texto).slice(0, MAX_NOVEDAD) });

/* Datos de una línea "Nombre: valor" (los opcionales) */
export const DATOS = [
  { k: "ingreso", nombre: "Ingreso", label: "Ingreso (n° de importación)", ph: "Ej.: 123AR" },
  { k: "encargado", nombre: "Encargado", label: "Encargado de la verificación", ph: "Quién pasa la información al sistema" },
  { k: "snTransductor", nombre: "SN transductor", label: "SN del transductor (si viene)", ph: "" },
  { k: "snBateria", nombre: "SN batería", label: "SN de la batería (si viene)", ph: "" },
  { k: "checklist", nombre: "Checklist", label: "Código del checklist", ph: "Ej.: KRKU10 (Kaixin RKU10)" },
];

const limpio = (s) => String(s || "").replace(/\s+/g, " ").trim();
const sinTilde = (s) => limpio(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
/* Nombres viejos o abreviados → estado actual */
const ALIAS = { "por revisar": "verificar", verificar: "verificar", listo: "verificado", salio: "salio", "en deposito": "salio", "no conformidad (nc)": "nc" };
const porNombre = (n) => {
  const t = sinTilde(n);
  return ESTADOS.find((e) => sinTilde(e.nombre) === t || e.k === t)?.k || ALIAS[t] || "verificar";
};

/* Texto del Notion → { estado, observaciones, tareas: [{ texto, hecha }], ingreso, encargado, snTransductor, snBateria, checklist } */
export function leerUnidad(texto) {
  const out = { estado: "verificar", observaciones: "", tareas: [], seguimiento: [], ...Object.fromEntries(DATOS.map((d) => [d.k, ""])) };
  for (const l of String(texto || "").split(/\r?\n/)) {
    let m;
    if ((m = l.match(NOVEDAD))) {
      out.seguimiento.push({ fecha: m[1], autor: limpio(m[2]), texto: limpio(m[3]) });
      continue;
    }
    if ((m = l.match(/^\s*\[( |x|X)\]\s*(.+)$/))) {
      out.tareas.push({ texto: limpio(m[2]), hecha: m[1] !== " " });
      continue;
    }
    if (!(m = l.match(/^\s*([^:[\]]+?)\s*:\s*(.*)$/))) continue;
    const campo = sinTilde(m[1]);
    if (campo === "estado") out.estado = porNombre(m[2]);
    else if (campo === "observaciones" || campo === "problema") out.observaciones = limpio(m[2]);
    else {
      const d = DATOS.find((x) => sinTilde(x.nombre) === campo);
      if (d) out[d.k] = limpio(m[2]);
    }
  }
  return out;
}

/* { estado, observaciones, tareas, seguimiento, …datos } → texto para el Notion */
export function escribirUnidad(u) {
  const lista = (u.tareas || []).map((t) => ({ texto: limpio(t.texto), hecha: Boolean(t.hecha) })).filter((t) => t.texto);
  let seg = (u.seguimiento || []).filter((n) => limpio(n.texto));
  const armar = () =>
    [
      `Estado: ${estadoDe(u.estado).nombre}`,
      ...DATOS.filter((d) => limpio(u[d.k])).map((d) => `${d.nombre}: ${limpio(u[d.k]).replace(/:/g, " ")}`),
      ...(limpio(u.observaciones) ? [`Observaciones: ${limpio(u.observaciones)}`] : []),
      ...(lista.length ? ["Tareas:", ...lista.map((t) => `[${t.hecha ? "x" : " "}] ${t.texto}`)] : []),
      ...(seg.length ? ["Seguimiento:", ...seg.map((n) => `${n.fecha} (${limpio(n.autor).replace(/[()]/g, "") || "Equipo"}): ${limpio(n.texto)}`)] : []),
    ].join("\n");
  let t = armar();
  while (t.length > MAX_TEXTO && seg.length > 1) {
    seg = seg.slice(1);
    t = armar();
  }
  return t;
}

/* Mail de cierre del ingreso (punto 6 del documento): asunto, destinatarios y cuerpo con cantidades y observaciones.
   unidades: [{ nombre, marca, sn, u }] de un mismo ingreso. */
export function mailDeCierre(ingreso, unidades) {
  const marcas = [...new Set(unidades.map((x) => x.marca).filter(Boolean))].join(" / ") || "Marca";
  const porModelo = new Map();
  for (const x of unidades) porModelo.set(x.nombre, [...(porModelo.get(x.nombre) || []), x.sn]);
  const obs = unidades.filter((x) => x.u.observaciones || x.u.estado === "nc");
  return [
    `Asunto: Ingreso ${ingreso} – ${marcas}`,
    "Para: Área de Compras · CC: Logística – Posventa",
    "",
    "Buenas tardes,",
    "Adjuntamos checklists con los SN de cada equipo.",
    "",
    "Cantidades recibidas:",
    ...[...porModelo].map(([n, sns]) => `• ${n}: ${sns.length} ${sns.length === 1 ? "unidad" : "unidades"} (SN ${sns.join(", ")})`),
    "",
    obs.length ? "Con observaciones:" : "Sin observaciones.",
    ...obs.map((x) => `• ${x.nombre} SN ${x.sn}${x.u.estado === "nc" ? " (No conformidad)" : ""}: ${x.u.observaciones || x.u.seguimiento.at(-1)?.texto || "ver detalle"}`),
    "",
    "Saludos,",
  ].join("\n");
}
