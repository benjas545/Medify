/* Catálogo Medify · lista de datos técnicos por tipo de equipo (solo los NOMBRES de los datos, nunca valores).
   Sirve para que todos los modelos de un tipo usen los mismos nombres y queden alineados en el comparador,
   y para armar el formulario "Completar especificaciones" de la ficha.
   Los valores salen del datasheet o el manual del Drive (regla 3 de CLAUDE.md: no inventar).
   Formato: "Nombre del dato" o "Nombre del dato|ayuda" (la ayuda se muestra como ejemplo de cómo escribirlo).
   Si un modelo tiene un dato que no está en la lista, se agrega igual con "+ Agregar otro dato". */
const CAMPOS = {
  detector: [
    "Tecnología|Ej.: panel plano de silicio amorfo, o lector CR",
    "Centelleador|Ej.: CsI o GOS",
    "Tamaño|Ej.: 14 × 17 in",
    "Área activa|En mm",
    "Matriz / píxel|Ej.: 2304 × 2800 · 150 µm",
    "Resolución|En lp/mm",
    "Conversión|En bits",
    "Comunicación|Wi-Fi, cable, banda",
    "Disparo|Ej.: AED (automático) o sincronizado con el generador",
    "Batería|Duración o cantidad de imágenes",
    "Protección|Ej.: IP56, carga máxima",
    "Peso|En kg",
    "Software",
  ],
  xray: [
    "Tipo|Fijo, rodante o portátil",
    "Potencia|En kW",
    "Rango de kV",
    "Rango de mA",
    "Rango de mAs",
    "Tiempo de exposición",
    "Foco|Tamaño del foco",
    "Colimador",
    "Mesa|Si incluye mesa y sus medidas",
    "Alimentación eléctrica",
    "Dimensiones",
    "Peso|En kg",
  ],
  carm: ["Potencia|En kW", "Rango de kV", "Rango de mA", "Foco", "Intensificador o detector", "Fluoroscopía", "Monitores", "Alimentación eléctrica", "Peso|En kg"],
  ct: ["Cortes por rotación", "Apertura del gantry", "Tiempo de rotación", "Potencia del generador", "Campo de visión", "Espesor de corte", "Software", "Alimentación eléctrica", "Peso|En kg"],
  eco: [
    "Formato|Portátil, de carro, de mano",
    "Pantalla|Tamaño y tipo",
    "Modos de imagen|Ej.: B, M, color, Doppler pulsado",
    "Transductores incluidos",
    "Transductores compatibles",
    "Puertos de transductor",
    "Batería",
    "Almacenamiento",
    "Conectividad|Ej.: DICOM, USB, Wi-Fi",
    "Peso|En kg",
  ],
  endo: [
    "Tipo|Rígido, flexible o videoendoscopio",
    "Diámetro de inserción|En mm",
    "Largo de trabajo|En mm o cm",
    "Canal de trabajo|En mm",
    "Angulación",
    "Fuente de luz",
    "Imagen|Resolución o tipo de cámara",
    "Salida de video",
    "Accesorios incluidos",
  ],
  insem: ["Especies", "Largo", "Material", "Visualización", "Accesorios incluidos"],
  monitor: ["Pantalla|Tamaño y tipo", "Parámetros", "Parámetros opcionales", "Especies", "Batería", "Alarmas", "Memoria y tendencias", "Conectividad", "Peso|En kg"],
  anest: [
    "Tipo de circuito",
    "Vaporizador|Agente y si está incluido",
    "Flujómetros",
    "Ventilador|Si incluye y de qué tipo",
    "Modos de ventilación",
    "Volumen corriente|Rango",
    "Pacientes|Especies o rango de peso",
    "Absorbedor de CO₂",
    "Alimentación de gases",
    "Dimensiones",
  ],
  capno: ["Tipo|Mainstream o sidestream", "Rango de EtCO₂", "Frecuencia respiratoria", "Pantalla", "Batería", "Peso|En kg"],
  bomba: ["Tipo|Volumétrica o de jeringa", "Rango de flujo|En ml/h", "Precisión", "Jeringas o equipos compatibles", "Modos de infusión", "Alarmas", "Batería", "Peso|En kg"],
  o2: ["Caudal|En l/min", "Concentración de oxígeno|En %", "Nivel de ruido|En dB", "Consumo|En W", "Dimensiones", "Peso|En kg"],
  mask: ["Tamaños", "Material", "Especies", "Conexión"],
  ecg: ["Canales", "Derivaciones", "Pantalla", "Impresión", "Interpretación automática", "Batería", "Conectividad", "Peso|En kg"],
  cage: ["Módulos|Cantidad y disposición", "Material", "Medidas por módulo", "Ventilación", "Calefacción u oxígeno", "Dimensiones totales"],
  camilla: ["Uso", "Material", "Medidas", "Altura", "Capacidad de carga"],
  mesa: ["Uso", "Material", "Medidas de la superficie", "Altura|Fija o regulable, rango", "Inclinación", "Accionamiento|Manual, hidráulico o eléctrico", "Capacidad de carga"],
  lamp: ["Montaje|Techo, rodante o pared", "Iluminancia|En lux", "Temperatura de color|En K", "Diámetro de la cúpula", "Cantidad de LED", "Regulación", "Alimentación eléctrica"],
  dental: ["Componentes|Turbina, micromotor, cavitador…", "Jeringa triple", "Succión", "Compresor", "Alimentación eléctrica", "Dimensiones"],
  dentrx: ["Tipo", "Rango de kV", "Rango de mA", "Tiempo de exposición", "Foco", "Sensor o película", "Alimentación eléctrica", "Peso|En kg"],
  cav: ["Frecuencia|En kHz", "Potencia", "Puntas incluidas", "Irrigación", "Pieza de mano", "Alimentación eléctrica"],
  usurg: ["Potencia máxima|En W", "Modos|Corte, coagulación, mezcla…", "Monopolar y bipolar", "Pedal", "Accesorios incluidos", "Alimentación eléctrica", "Peso|En kg"],
  co2: ["Potencia|En W", "Longitud de onda", "Modos de emisión", "Brazo o fibra", "Pantalla", "Alimentación eléctrica", "Peso|En kg"],
  warm: ["Medidas", "Rango de temperatura", "Control", "Material", "Alimentación eléctrica"],
  laser: ["Clase de láser", "Longitud de onda", "Potencia", "Protocolos", "Pantalla", "Batería", "Peso|En kg"],
  autoclave: ["Capacidad|En litros", "Clase|Ej.: B o N", "Ciclos", "Temperatura", "Tiempo de ciclo", "Secado", "Alimentación eléctrica", "Dimensiones"],
  agit: ["Tipo de movimiento", "Velocidad", "Capacidad", "Temporizador", "Alimentación eléctrica"],
  gas: ["Parámetros", "Tipo de muestra", "Volumen de muestra", "Tiempo de análisis", "Insumos|Cartuchos o tarjetas", "Pantalla", "Batería", "Conectividad"],
  hema: ["Parámetros", "Especies", "Volumen de muestra", "Muestras por hora", "Diferencial", "Reactivos", "Pantalla", "Conectividad"],
  centri: ["Velocidad máxima|En rpm", "Fuerza centrífuga|En g", "Capacidad", "Rotor", "Temporizador", "Alimentación eléctrica"],
  micro: ["Tipo", "Cabezal", "Objetivos", "Oculares", "Aumentos", "Iluminación", "Cámara"],
  motor: ["Tipo", "Velocidad", "Torque", "Piezas de mano", "Alimentación|Batería o cable", "Esterilización"],
  prcl: ["Contenido del set", "Material", "Tamaños", "Esterilización"],
  tplo: ["Contenido del set", "Material", "Tamaños", "Esterilización"],
  instr: ["Contenido del set", "Material", "Esterilización"],
  tono: ["Método|Rebote o aplanación", "Rango de medición", "Especies", "Pantalla", "Batería", "Peso|En kg"],
};

/* [{ nombre, ayuda }] para un tipo de equipo (vacío si el tipo no tiene lista) */
export const camposDe = (ic) => (CAMPOS[ic] || []).map((c) => ({ nombre: c.split("|")[0], ayuda: c.split("|")[1] || "" }));

/* Nombre de un dato para comparar: sin mayúsculas, tildes ni espacios de más ("Área activa" = "area activa") */
export const claveDato = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/* Ordena datos [{ titulo }] según la lista del tipo; los que no están en la lista van al final, en su orden */
export function ordenarDatos(lista, ic) {
  const orden = camposDe(ic).map((c) => claveDato(c.nombre));
  const pos = (x) => {
    const k = orden.indexOf(claveDato(x.titulo));
    return k < 0 ? orden.length : k;
  };
  return lista.map((x, k) => [x, k]).sort((a, b) => pos(a[0]) - pos(b[0]) || a[1] - b[1]).map(([x]) => x);
}
