/* Catálogo Medify · tipos de carpeta del Drive (SDL en datos.js): orden y nombre corto.
   Los usan la pestaña de carpetas (views/tabs/DriveTab.jsx) y el comparador (views/Compare.jsx).
   Un tipo nuevo se agrega acá y en SDK de DriveTab.jsx (descripción e ícono). */
export const ORDEN_CARPETAS = "inst cap man guide ds mant cal trb st med sw wifi gen key obs kit".split(" ");

export const NOMBRE_CARPETA = {
  inst: "Instalación",
  cap: "Capacitación",
  man: "Manual",
  guide: "Guía rápida",
  ds: "Hoja de datos",
  mant: "Mantenimiento",
  cal: "Calibración",
  trb: "Problemas conocidos",
  st: "Servicio técnico",
  med: "Medidas",
  sw: "Software",
  wifi: "Wi-Fi",
  gen: "Carpeta general",
  key: "Clave o activación",
  obs: "Medidas obstétricas",
  kit: "Kit de instrumentación",
};
