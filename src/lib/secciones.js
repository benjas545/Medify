/* Catálogo Medify · secciones de la ficha que el equipo puede completar o editar desde la página.
   Las usan la página (formularios) y la función api/material.js (validación y Notion), así no se desfasan.
   nombre = opción "Sección" de la base del Notion · area = Comercial (com) o Servicio técnico (tec)
   campos: titulo (texto principal) · texto (segundo texto) · fuente (link o archivo, obligatorio) · link (link opcional)
   acciones: qué se puede hacer (agregar, editar, borrar) */
export const SECCIONES = {
  resumen: { nombre: "En pocas palabras", area: "com", acciones: ["editar"], titulo: { label: "En pocas palabras", max: 600, largo: true } },
  media: {
    nombre: "Pitch y material de venta",
    area: "com",
    fuente: true,
    titulo: { label: "Qué es", ph: "Ej.: Folleto 2026 · Pitch de 1 minuto", max: 140 },
    texto: { label: "Nota (opcional)", max: 500, opcional: true },
  },
  preguntas: { nombre: "Preguntas", area: "com", titulo: { label: "Pregunta para el cliente", ph: "Ej.: ¿Cuántas placas hacen por día?", max: 300, largo: true } },
  destacar: { nombre: "Qué destacar", area: "com", titulo: { label: "Qué destacar", ph: "Ej.: Imagen en segundos: más pacientes por turno.", max: 300, largo: true } },
  objeciones: {
    nombre: "Si el cliente dice o pregunta",
    area: "com",
    titulo: { label: "Qué dice o pregunta el cliente", ph: "Ej.: Es una inversión alta", max: 300 },
    texto: { label: "Cómo responder", max: 1500 },
  },
  cerrar: { nombre: "Antes de cerrar", area: "com", titulo: { label: "Qué confirmar antes de cerrar", ph: "Ej.: Computadora con los requisitos del software.", max: 300, largo: true } },
  accesorios: { nombre: "Accesorios", area: "com", link: true, titulo: { label: "Accesorio", ph: "Ej.: Batería extra", max: 140 } },
  /* Especificaciones: un dato por fila (nombre del dato + valor). Los nombres sugeridos por tipo están en lib/fichaTecnica.js */
  specs: {
    nombre: "Especificaciones",
    area: "com",
    titulo: { label: "Dato", ph: "Ej.: Área activa", max: 80 },
    texto: { label: "Valor (del datasheet o manual del Drive)", max: 400 },
  },
  /* Marketing: fotos y videos del equipo (archivo de hasta 4 MB, o link del Drive / YouTube para los videos largos) */
  marketing: {
    nombre: "Marketing",
    area: "com",
    fuente: true,
    titulo: { label: "Qué es", ph: "Ej.: Foto del equipo en uso · Reel de 30 segundos", max: 140 },
    texto: { label: "Nota (opcional)", max: 500, opcional: true },
  },
  /* Procesos: un flujo por fila. titulo = nombre del proceso; texto = "Tipo: Ingreso" + un bloque por línea
     ("1. Título del bloque: explicación"), ver lib/procesos.js. todos = se puede cargar para todos los equipos. */
  procesosCom: {
    nombre: "Procesos comerciales",
    area: "com",
    todos: true,
    titulo: { label: "Nombre del proceso", ph: "Ej.: Ingreso de un pedido", max: 140 },
    texto: { label: "Bloques del proceso", max: 4000 },
  },
  procesosTec: {
    nombre: "Procesos de servicio técnico",
    area: "tec",
    todos: true,
    titulo: { label: "Nombre del proceso", ph: "Ej.: Ingreso de un equipo a reparación", max: 140 },
    texto: { label: "Bloques del proceso", max: 4000 },
  },
  /* Capturas de los bloques de un proceso: una foto por fila. El bloque la nombra con "[foto:<id de la fila>]"
     (ver lib/procesos.js). No se muestran solas en ninguna pestaña; una misma foto puede usarse en las dos áreas. */
  procesoFotos: {
    nombre: "Fotos de procesos",
    area: "ambas",
    fuente: true,
    titulo: { label: "Qué muestra", max: 140 },
    texto: { label: "Nota (opcional)", max: 500, opcional: true },
  },
  /* Equipos que están en la oficina (pantalla "Oficina", no es una pestaña de la ficha): una fila por unidad.
     Título = n° de serie de la unidad · Texto = estado, datos del ingreso, observaciones y tareas (formato en lib/oficina.js) */
  oficina: {
    nombre: "Equipos en la oficina",
    area: "tec",
    titulo: { label: "N° de serie (SN) del equipo", ph: "Ej.: 2260500610 (si no tiene: «sin SN · el de demo»)", max: 140 },
    texto: { label: "Estado, datos del ingreso, observaciones y tareas", max: 4000 },
  },
  carpetas: {
    nombre: "Carpetas del Drive",
    area: "tec",
    fuente: true,
    titulo: { label: "Qué es", ph: "Ej.: Video de calibración", max: 140 },
    texto: { label: "Nota (opcional)", max: 500, opcional: true },
  },
  problemas: {
    nombre: "Problemas",
    area: "tec",
    titulo: { label: "Problema o consulta", ph: "Ej.: No enciende después de un corte de luz", max: 300 },
    texto: { label: "Solución", max: 1500 },
  },
};

export const accionesDe = (seccion) => SECCIONES[seccion]?.acciones || ["agregar", "editar", "borrar"];
export const seccionPorNombre = (nombre) => Object.keys(SECCIONES).find((k) => SECCIONES[k].nombre === nombre) || null;

/* Material cargado antes de que existieran las secciones (columna "Tipo") → sección equivalente */
export const seccionDeTipo = (tipo, area) =>
  tipo === "Link" || tipo === "Archivo" ? (area === "tec" ? "carpetas" : "media")
  : tipo === "Dato para vender" ? "destacar"
  : tipo === "Objeción" ? "objeciones"
  : tipo === "Consulta resuelta" ? "problemas"
  : null;

/* Clave de alcance: el id de la ficha, "tipo:<tipo de equipo>" para todos los modelos de ese tipo,
   o "todos" para todos los equipos del catálogo (solo en las secciones con todos: true, como los procesos) */
export const claveAlcance = (ficha, alcance) => (alcance === "todos" ? "todos" : alcance === "tipo" ? "tipo:" + ficha.ic : ficha.id);
export const alcancesDe = (seccion) => (SECCIONES[seccion]?.todos ? ["modelo", "tipo", "todos"] : ["modelo", "tipo"]);
