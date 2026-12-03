/* ============================================================================
   Catálogo Medify · DATOS
   Todo el contenido del catálogo: íconos, fichas (ITEMS), consultas del Notion (FAQ),
   carpetas del Drive (SDL) y tipos de equipo (GRP). Ver README.md › "Cómo agregar equipos".
   REGLA: nunca copiar contraseñas del Notion a este archivo (usar pass:true).
   ============================================================================
   GUIA_URL: link opcional a una "Guía de diagnóstico". Si queda vacío, el texto se muestra sin link. */
const GUIA_URL="";
/* ========================== */
const IC={
insem:`<path d="M4 30h18M22 26v8l12-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="6" y="24" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 24V12M9 16l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 8c2 2 4 2 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
ecg:`<rect x="4" y="7" width="32" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21h6l2-6 3 12 3-9 2 3h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
autoclave:`<rect x="5" y="8" width="30" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="21" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 17c1.5 1.5 1.5 3 0 4.5M19 17c1.5 1.5 1.5 3 0 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M30 14v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
tono:`<path d="M3 20c5-8 11-12 17-12s12 4 17 12c-5 8-11 12-17 12S8 28 3 20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="20" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="20" r="2.2" fill="currentColor"/>`,
disc:`<rect x="5" y="10" width="30" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 18v14a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 24h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
usurg:`<path d="M5 35l14-14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19 21l6-6 4 4-6 6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M29 7a6 6 0 0 1 4 4M28 2a11 11 0 0 1 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
co2:`<rect x="4" y="24" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 24V15l9-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 7l10 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 3"/><circle cx="34" cy="20" r="2.5" fill="currentColor"/>`,
warm:`<rect x="4" y="23" width="32" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 19c-2-3 2-5 0-9M20 19c-2-3 2-5 0-9M28 19c-2-3 2-5 0-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
laser:`<rect x="15" y="3" width="10" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 20h4v4h-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 28v8M14 27l-5 7M26 27l5 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
agit:`<rect x="5" y="27" width="30" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 27V6h8v21" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 19c3 3 11 3 14 0M13 13c3 3 11 3 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
gas:`<rect x="6" y="5" width="28" height="30" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="11" y="10" width="18" height="10" rx="1.5" fill="currentColor" opacity=".3"/><circle cx="14" cy="28" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="22" cy="27" r="1.5" fill="currentColor"/><circle cx="27" cy="29" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
hema:`<rect x="5" y="8" width="30" height="27" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 13c-4 5-5 7-5 9.5a5 5 0 0 0 10 0c0-2.5-1-4.5-5-9.5z" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
centri:`<circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="currentColor"/><path d="M20 8v6M20 26v6M8 20h6M26 20h6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`,
micro:`<path d="M13 4l6 3-7 13-6-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 21l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 12a12 12 0 0 1 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 35h24M15 30h13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
dental:`<path d="M5 30l7-12h12l3 6h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 18V10h6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 6c3 0 5 2 5 5 0 2-1 3-1 5l-1 4h-2l-1-3-1 3h-2l-1-4c0-2-1-3-1-5 0-3 2-5 5-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 34h30" stroke="currentColor" stroke-width="2"/>`,
dentrx:`<path d="M20 5c5 0 8 3 8 8 0 4-2 6-2 9l-2 11h-3l-1-7-1 7h-3l-2-11c0-3-2-5-2-9 0-5 3-8 8-8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12l6 3M4 20h6M4 28l6-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`,
cav:`<path d="M8 32L26 14l4 4L12 36z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M28 12l4-4 2 2-4 4M30 6l1-2M34 10l2-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
camilla:`<rect x="4" y="12" width="32" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 18v10M12 28h16M14 32h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="33" r="2" fill="currentColor"/><circle cx="28" cy="33" r="2" fill="currentColor"/>`,
mesa:`<rect x="5" y="10" width="30" height="5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 15v18M31 15v18M9 25h22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
capno:`<rect x="5" y="8" width="22" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21h3l2-7h5l2 7h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M27 17h4a3 3 0 0 1 3 3v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
mask:`<path d="M8 16c0-6 5-10 12-10s12 4 12 10c0 8-6 16-12 16S8 24 8 16z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 32v4M14 14h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="21" r="3.5" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="1.6"/>`,
carm:`<path d="M30 8a13 13 0 1 0 0 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="26" y="5" width="8" height="6" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="26" y="29" width="8" height="6" rx="1.5" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="2"/><path d="M30 12v16" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2"/>`,
ct:`<circle cx="17" cy="18" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="18" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 34h32M22 24h14v6H22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
detector:`<rect x="6" y="9" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 13h20M10 17h20M10 21h20M10 25h20" stroke="currentColor" stroke-width="1" opacity=".5"/><path d="M30 5a6 6 0 0 1 4 4M28 7a3 3 0 0 1 2 2" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
xray:`<rect x="10" y="4" width="20" height="9" rx="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 13l-8 16h16z" fill="currentColor" opacity=".25"/><path d="M6 31h28" stroke="currentColor" stroke-width="2"/>`,
eco:`<rect x="13" y="4" width="14" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 27q8 5 16 0M10 32q10 6 20 0" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
endo:`<rect x="5" y="6" width="9" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 14c12 0 8 18 20 18" fill="none" stroke="currentColor" stroke-width="3"/>`,
anest:`<rect x="6" y="8" width="12" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="21" y="14" width="13" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="27.5" cy="20.5" r="3" fill="currentColor"/>`,
bomba:`<rect x="8" y="5" width="24" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="12" y="9" width="16" height="8" rx="1" fill="currentColor" opacity=".3"/><path d="M26 20v12" stroke="currentColor" stroke-width="2"/>`,
monitor:`<rect x="4" y="7" width="32" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 19h6l2-5 3 10 2-5h11" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
o2:`<rect x="10" y="6" width="20" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="25" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">O2</text>`,
lamp:`<path d="M20 3v8M6 18q14-12 28 0z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 20l8 14M28 20l-8 14M20 20v14" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2"/>`,
cage:`<rect x="5" y="7" width="30" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 7v26M17 7v26M23 7v26M29 7v26" stroke="currentColor" stroke-width="1.2"/>`,
tplo:`<rect x="15" y="4" width="10" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="11" r="2" fill="currentColor"/><circle cx="20" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="29" r="2" fill="currentColor"/>`,
prcl:`<path d="M8 32l18-18a5 5 0 0 1 7 7L15 39" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6 30l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="25" r="2" fill="currentColor"/><circle cx="24" cy="18" r="2" fill="currentColor"/><circle cx="29.5" cy="13.5" r="1.6" fill="currentColor"/><path d="M5 9h10M10 4v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>`,
instr:`<path d="M8 6l12 16M32 6L20 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="14" cy="30" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="26" cy="30" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M17.5 26.5L20 22l2.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
motor:`<rect x="4" y="10" width="24" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 20l3 14h7l-2-14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M33 9a7 7 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.4"/>`
};

/* --------- Datos --------- */
const ITEMS=[
{id:"mars-1417v",line:"eq",st:"tec",equipo:"Digitalizador inalámbrico",marca:"iRay",modelo:"Mars 1417V",ic:"detector",
 chips:["14×17 in","Wi-Fi 2,4/5 GHz","CsI","AED"],
 com:{pitch:"Detector inalámbrico tamaño casete: entra en el Bucky existente y, gracias al disparo automático (AED), digitaliza un equipo de rayos analógico sin cablearlo al generador.",
  specs:[["Tecnología","Silicio amorfo, conversión indirecta"],["Centelleador","CsI de deposición directa"],["Área activa","346 × 420 mm"],["Matriz / píxel","2304 × 2800 · 150 µm"],["Resolución","3,4 lp/mm"],["Conversión","16 bits"],["Comunicación","Wi-Fi doble banda 2,4 y 5 GHz"],["Disparo","AED iSync+ (sin conexión al generador)"]],
  para:"Clínicas de pequeños animales que quieren pasar de CR o película a digital sin cambiar el equipo de rayos; también sirve para un portátil.",
  dif:["Retrofit: no hace falta interfaz con el generador.","CsI: mejor imagen con menos dosis que un centelleador GOS.","Formato casete ISO 4090: entra en el Bucky."],
  req:["PC con los requisitos de la consola.","Generador 40–150 kV.","La sala de rayos debe estar habilitada por radiofísica sanitaria (es del equipo, no del detector)."],
  acc:["Batería extra y cargador","Funda protectora para fluidos","Soporte para tomas horizontales"],
  faq:[["¿Sirve con mi equipo de rayos actual?","Sí, el AED detecta la radiación solo. Con portátiles de muy baja potencia conviene probar antes."],["¿Hay que calibrarlo si lo muevo de sala?","El fabricante plantea que no hace falta recalibrar al moverlo entre equipos; confirmar con el manual."],["¿Qué pasa si se cae?","El vidrio del panel puede fisurarse; los golpes suelen quedar fuera de garantía. Recomendar funda y cuidado."]],
  docs:[["PDF","Folleto Mars 1417V","Comercial"],["PDF","Comparativa Mars vs Venu","Comercial"]]},
 tec:{cap:[["Instalación y configuración de red","Video"],["Calibración con iDetector","Video"]],
  man:[["Manual de usuario Mars 1417V","PDF"],["Manual de servicio","PDF"],["Guía de integración SDK","PDF"]],
  mant:[["Offset","Frecuente, cambia con la temperatura (lo hace la consola)"],["Ganancia (flat field)","Al instalar y si cambian tubo, distancia o filtro"],["Mapa de defectos","Al instalar y si aparecen píxeles nuevos"],["Batería","Revisar autonomía en cada visita"]],
  prob:[["Dispara pero no llega la imagen","AED no detectó: dosis baja o disparo corto","Repetir con más mAs; revisar modo de disparo y estado listo"],["Se desconecta del Wi-Fi","Batería baja o red mal configurada","Cargar batería; probar con cable de servicio; revisar IP, SSID y banda"],["Líneas fijas","Calibración vieja","Rehacer offset, ganancia y defectos"]],
  err:"Pendiente: tabla de códigos del manual de servicio.",rep:["Batería","Cargador","Cable de servicio Ethernet"]},
 src:[["Ficha MedicalExpo","https://www.medicalexpo.com/prod/iray-technology/product-92939-868429.html"],["Ficha comercial con especificaciones","https://healicom.en.made-in-china.com/product/JOzTIqkdnpho/China-Iray-Wireless-X-ray-Flat-Panel-Detector-for-Digital-Radiography.html"]]},

{id:"mars-1717v",line:"eq",st:"tec",equipo:"Digitalizador inalámbrico",marca:"iRay",modelo:"Mars 1717V-VSI",ic:"detector",
 chips:["17×17 in","Wi-Fi ac","CsI","DQE 0,40"],
 com:{pitch:"Detector inalámbrico cuadrado de 43 × 43 cm: un campo grande para tórax y abdomen de perros grandes sin rotar el detector.",
  specs:[["Centelleador","CsI de deposición directa"],["Área activa","427 × 427 mm"],["Matriz / píxel","3072 × 3072 · 139 µm"],["Resolución","3,6 lp/mm"],["MTF a 1 lp/mm","0,65"],["DQE a 1 lp/mm","0,40 (RQA5, 2,5 µGy)"],["Comunicación","Wi-Fi 802.11a/b/g/n/ac; Ethernet solo servicio"],["Consumo","Máx. 30 W"]],
  para:"Clínicas con mucha radiología de tórax y abdomen en razas medianas y grandes.",
  dif:["Campo cuadrado grande: menos repeticiones por mal encuadre.","DQE 0,40: buena eficiencia de dosis."],
  req:["Generador 40–150 kV.","PC con placa de red Gigabit para servicio."],
  acc:["Batería extra","Funda","Soporte"],
  faq:[["¿Por qué 17×17 y no 14×17?","Cubre más anatomía sin girar el detector; ideal para perros grandes."]],
  docs:[["PDF","Folleto Mars 1717V","Comercial"]]},
 tec:{cap:[["Calibración con iDetector","Video"]],man:[["Manual de usuario","PDF"],["Manual de servicio","PDF"]],
  mant:[["Offset / ganancia / defectos","Igual que Mars 1417V"]],
  prob:[["Bandas que cambian entre imágenes","Interferencia o cargador conectado","Desconectar cargador; revisar tierra y cables"]],
  err:"Pendiente.",rep:["Batería","Cargador"]},
 src:[["510(k) K201043 (FDA)","https://fda.innolitics.com/device/K201043"]]},

{id:"venu-1717xv",line:"eq",st:"tec",equipo:"Digitalizador con cable",marca:"iRay",modelo:"Venu 1717XV",ic:"detector",
 chips:["17×17 in","Con cable","Veterinario"],
 com:{pitch:"Versión veterinaria del panel con cable de iRay: se instala fijo en la mesa de rayos y se olvida de baterías y de Wi-Fi.",
  specs:[["Uso","Radiografía veterinaria"],["Tamaño","17 × 17 in"],["Comunicación","Con cable"],["Referencia técnica","El Venu1717X (versión humana) declara CsI, 3072 × 3072, 139 µm, Gigabit Ethernet e IPX1 en su 510(k); confirmar ficha del XV"]],
  para:"Clínicas con sala fija que priorizan estabilidad y no necesitan mover el detector.",
  dif:["Sin batería que cargar o reemplazar.","Conexión estable por cable."],
  req:["Recorrido de cable hasta la consola.","Generador 40–150 kV."],acc:["Cable de repuesto"],
  faq:[["¿Mars o Venu?","Mars si el detector se mueve o va con un portátil; Venu si queda fijo en la mesa."]],
  docs:[["PDF","Folleto Venu 1717XV","Comercial"]]},
 tec:{cap:[],man:[["Manual de usuario Venu 1717XV","Carpeta","https://drive.google.com/drive/folders/1EyrFnLZjU8RbX9QdqOynzCskxyhdCctI"]],mant:[["Offset / ganancia / defectos","Mismo esquema que Mars"]],
  prob:[["No conecta","Cable o placa de red de la PC","Revisar cable y que la PC tenga placa Gigabit"]],err:"Pendiente.",rep:["Cable de datos"]},
 src:[["Venu 1717XV en MedicalExpo","https://www.medicalexpo.com/prod/iray-technology/product-92939-2802764.html"],["510(k) K221714 Venu1717X (FDA)","https://fda.innolitics.com/device/K221714"]]}
];
[].forEach(([e,ic])=>ITEMS.push({id:e.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]+/g,"-"),line:"eq",st:"pend",equipo:e,marca:"Marca a cargar",modelo:"Modelos del Drive",ic,chips:[]}));



/* ===== Registro de Notion: "FAQs Técnicos - Medify" · Digitalizadores =====
   Cada entrada sigue el patrón del Notion: Marca · Modelo · Consulta → solución.
   Las páginas de contraseñas quedan solo en Notion (no se copian acá). */
const NOTION_DB="https://app.notion.com/p/35971858642d806cbaa8c7a29619ad54";
const NP=id=>"https://app.notion.com/p/"+id;
const FAQ=[
 {marca:"IRAY",modelo:"MARS",t:"¿Para qué es el cable USB-C que viene con el equipo?",s:["Sirve para conectar el Mars por cable cuando hace falta: reemplaza temporalmente la conexión inalámbrica."],url:NP("3d071858642d8066ba04c3c7723f80f2")},
 {marca:"IRAY",modelo:"MARS 1417X",t:"Cómo conectar el panel a un router",s:["Cambiar el segmento del router y asignarle la IP 192.168.8.1.","Configurar DHCP en el rango 192.168.8.2 a 192.168.8.200.","Crear una red Wi-Fi (SSID) nueva en 5 GHz, por ejemplo «PANEL-IRAY».","En iDetector: pestaña Detector / WIFI → botón CLIENT → ADD con los datos de esa red → SELECT → WRITE WIFI CONFIG.","El panel pasa de modo AP a modo CLIENT y queda conectado al router. La comunicación con la PC puede ser por Wi-Fi o por cable."],url:NP("35971858642d81f590bfd41f0ba81650")},
 {marca:"IRAY",modelo:"venus/mars",t:"Adquirir y guardar imágenes desde iDetector",s:["En iDetector, pestaña Acquire: si el modo de disparo (trigger mode) es INNER, presionar PREP.","Aparece una barra verde: el panel está listo para recibir rayos X.","Colocar el objeto sobre el panel y disparar: la imagen se muestra en iDetector.","Para guardarla: SAVE → formato DCM → elegir la carpeta de Windows."],url:NP("3b971858642d80068bc1d3d5540ffa10")},
 {marca:"IRAY",modelo:"Todos",t:"Error 217: el software no abre",s:["Verificar si falta el archivo DRFC.mdb en la carpeta DB del software.","Si falta, copiarlo desde el backup (DRFV.mdb → DRFC.mdb).","Abrir el software. Si aparece «Access violation in CBItemMgt.dll», repetir la copia con /Y para reemplazarlo por la versión completa del backup."],
  code:'dir "C:\\XRayVetDR\\Xray\\XRayVetDR\\XRayConsole\\DB\\"\ncopy "C:\\XRayVetDR\\Xray\\XRayVetDR\\XRayConsole\\Backups\\Default\\DB\\DRFV.mdb" "C:\\XRayVetDR\\Xray\\XRayVetDR\\XRayConsole\\DB\\DRFC.mdb"\ncopy "C:\\XRayVetDR\\Xray\\XRayVetDR\\XRayConsole\\Backups\\Default\\DB\\DRFV.mdb" "C:\\XRayVetDR\\Xray\\XRayVetDR\\XRayConsole\\DB\\DRFC.mdb" /Y',img:true,url:NP("3c671858642d8018a7dac5c848ec8684")},
 {marca:"IRAY",modelo:"todos",t:"Error de touchscreen driver",s:["Desde una instalación que funcione, copiar de la carpeta capturedriver-iray los archivos mysql.data.dll y Newtonsoft.Json.dll, y pegarlos en la que tiene el error."],url:NP("3d771858642d807f87a8d0bfd5c19f80")},
 {marca:"IRAY",modelo:"Todos",t:"Mala calidad de imagen (software)",s:["En «Gestión de la imagen», verificar que el procesamiento esté emparejado entre «haz de luz» y «mejora de la imagen»."],img:true,url:NP("3c371858642d80b893c6f4698e76a606")},
 {marca:"IRAY",modelo:"Todos",t:"Cómo activar la barra de exposición",s:[],img:true,url:NP("35971858642d81c3aee9c0ca558e9061")},
 {marca:"IRAY",modelo:"todos",t:"Ver el LOG desde la aplicación",s:[],img:true,url:NP("3d671858642d80e0a9f6cf4f9fec4fb3")},
 {marca:"IRAY",modelo:"Todos",t:"Descargar imágenes",s:["El procedimiento está en un archivo del Drive."],link:["Abrir el archivo en el Drive","https://drive.google.com/file/d/1CVqFMrxXUOpcUGrzWUYCySLLSjssxboW/view"],url:NP("3c371858642d80a5aafeee9fd3af24d2")},
 {marca:"IRAY",modelo:"VENU",t:"Falló la conexión",s:["Esperar los 2 minutos que tarda la vinculación antes de reintentar."],url:NP("41b71858642d80519d96cfcd735ca631")},
 {marca:"IRAY",modelo:"Venu",t:"No deja exportar la imagen",s:[],img:true,url:NP("39771858642d800faec9e0c546b96b21")},
 {marca:"IRAY",modelo:"Venu",t:"Cambiar de pantalla (monitor)",s:["Hay un video con el procedimiento en el Drive."],link:["Ver el video en el Drive","https://drive.google.com/file/d/10gRfl5pe6MKWR5k9LTdi4ss2kzo5EFpg/view"],url:NP("38371858642d809090d7e323a78f21ab")},
 {marca:"CARERAY",modelo:"750 CW",t:"Temperaturas de trabajo del panel",s:["En uso: entre 5 y 35 °C.","Para trasladarlo: entre −20 y +55 °C."],url:NP("39771858642d80a7a08bca6c8aacbef5")},
 {marca:"CARERAY",modelo:"CW750",t:"Borrar el almacenamiento temporal",s:["Ir a C:\\VETDROC…\\CareRay\\<número de serie del panel>\\TempImage\\<carpeta con fecha>.","Eliminar todos los archivos de esa carpeta."],url:NP("35971858642d817aad37f90ff682fb65")},
 {marca:"CARERAY",modelo:"CW750",t:"Reinstalar el software",s:["Reinstalar el PPACS. Si se elige borrar lo anterior, el software se reinstala desde cero."],url:NP("3a471858642d801e9ceafcc241f606ca")},
 {marca:"CARERAY",modelo:"todos",t:"No aparece el usuario",s:["Revisar el archivo logonconf.","Si está vacío, cargarle este contenido XML:"],code:'<?xml version="1.0" encoding="utf-8"?>\n<AppSetting>\n<Data key="UserID" value="mgr" />\n</AppSetting>',url:NP("3b871858642d80be8cc2cd352f9540ad")},
 {marca:"PIXXGEN",modelo:"Pixx1417",t:"Habilitar el modo equino",s:["Abrir la carpeta Zview → ejecutar Setup.exe → cambiar el campo «kind» a Equine."],pass:true,url:NP("35971858642d81af8cece49df8718577")},
 {marca:"PIXXGEN",modelo:"PIXX1417",t:"Exportar los indicios de las imágenes",s:["El procedimiento está en un archivo del Drive."],link:["Abrir el archivo en el Drive","https://drive.google.com/file/d/1i_f0_1nnPT08DC8NopKjfiCTKz0pO5rU/view"],url:NP("38371858642d800eb6a2ee04ce48eed6")},
 {marca:"AGFA",modelo:"CR10x",t:"Monitor compatible",s:["Funciona con un monitor común de 22 pulgadas; no hace falta que sea cuadrado."],url:NP("35971858642d816a9fa2d279bbc4a1e5")},
 {marca:"CARESTREAM",modelo:"Vitaflex",t:"Desactivar el aviso de limpieza de rodillos",s:["Entrar a Utility Center con el usuario de servicio.","Herramientas CR → Configuración de sistema POC → «Config. sistema POC Vita».","Mantenimiento → «Activar limpieza de los rodillos».","Retirar el cabezal (tornillos), limpiar los rodillos y volver a colocarlo: el contador vuelve a cero."],pass:true,url:NP("35971858642d8170b439feaa184bc270")},
 {grp:"dentrx",marca:"RWD",modelo:"X5000",t:"Activar la licencia",s:["Abrir el software XCMOSImaging → pestaña Ayuda → Registrar (R).","Cargar los datos del cliente (Medify) y hacer clic en «Exportar archivo requerido»."],url:NP("35971858642d8141b14ef667b889fba3")},
 {marca:"Todos",modelo:"Todos",t:"Tabla de referencia de exposición para clientes",s:["Hay una planilla con la tabla de exposición para entregarle al cliente, adjunta en la página de Notion."],url:NP("37c71858642d80958a05d476ab69aed7")},
 {marca:"Todos",modelo:"Todos",t:"Uso con Potter Bucky",s:["Se retira (despega) la rejilla y se coloca el digitalizador por debajo.","El software también puede eliminar artefactos por algoritmo, pero no es algo que se ofrece."],url:NP("39571858642d80cb9c8bc432cd35c751")}
];
/* Digitalizadores que aparecen en el Notion y todavía no tenían ficha (solo datos técnicos) */
const TEC_ONLY=(id,marca,modelo,equipo,chips,nk)=>({id,line:"eq",st:"tec",comPend:true,equipo,marca,modelo,ic:"detector",chips,nk,
  com:{pitch:"",specs:[],para:"",dif:[],req:[],acc:[],faq:[],docs:[]},
  tec:{cap:[],man:[],mant:[],prob:[],err:"Pendiente: tabla de códigos de error del manual del proveedor (Drive).",rep:[]},
  src:[["FAQs Técnicos - Medify (Notion)",NOTION_DB]]});
ITEMS.push(
  TEC_ONLY("luna","iRay","Luna 1013XE","Digitalizador",[],{marca:"IRAY",m:["luna"]}),
  TEC_ONLY("swortech","Swortech","Swortech (general)","Digitalizador",[],{marca:"SWORTECH",m:[""]}),
  TEC_ONLY("careray-cw750","Careray","CW750","Digitalizador (panel plano)",["Software PPACS"],{marca:"CARERAY",m:["750"]}),
  TEC_ONLY("careray-cw1500","Careray","CW1500","Digitalizador (panel plano)",[],{marca:"CARERAY",m:["1500"]}),
  TEC_ONLY("carestream-directview","Carestream","DirectView CR","Digitalizador",[],{marca:"CARESTREAM",m:["directview"]}),
  TEC_ONLY("carestream-vitaflex","Carestream","Vita Flex","Digitalizador CR (lector de placas)",["CR"],{marca:"CARESTREAM",m:["vita"]}),
  TEC_ONLY("pixxgen-pixx1417","Pixxgen","Pixx1417","Digitalizador (panel plano)",["Software Zview","Modo equino"],{marca:"PIXXGEN",m:["1417"]}),
  TEC_ONLY("rwd-ds1","RWD","DS1","Radiología dental",["Dental"],{marca:"RWD",m:["ds1"]}),
  TEC_ONLY("iray-mars1013x","iRay","Mars 1013X","Digitalizador",[],{marca:"IRAY",m:["1013x"]}),
  TEC_ONLY("iray-mars1417x","iRay","Mars 1417X","Digitalizador",[],{marca:"IRAY",m:["1417x"]}),
  TEC_ONLY("fujifilm-primat2","Fujifilm","Prima T2","Digitalizador CR (lector de placas)",[],{marca:"FUJIFILM",m:["prima"]}),
  TEC_ONLY("agfa-cr","AGFA","CR 10/20/30","Digitalizador CR (lector de placas)",["CR"],{marca:"AGFA",m:["cr"]})
);
const GRP={detector:"Digitalizadores",xray:"Rayos X",carm:"Arcos en C",ct:"Tomógrafos",eco:"Ecógrafos",endo:"Endoscopía",motor:"Motores",prcl:"Set PRCL",tplo:"Set TPLO",instr:"Instrumental general",monitor:"Monitores multiparamétricos",anest:"Máquinas de anestesia",capno:"Capnógrafos",bomba:"Bombas de infusión",o2:"Concentradores de oxígeno",mask:"Máscaras",cage:"Jaulas de internación",camilla:"Camillas",mesa:"Mesas",lamp:"Lámparas cialíticas",dental:"Unidades dentales",dentrx:"Radiología dental",cav:"Cavitadores dentales",usurg:"Bisturíes",co2:"Láser de CO₂",warm:"Colchones térmicos",laser:"Terapia láser",agit:"Agitadores",gas:"Analizadores de gases",hema:"Analizadores hematológicos",centri:"Centrífugas",micro:"Microscopios",insem:"Pistolas de inseminación",ecg:"Electrocardiógrafos",autoclave:"Autoclaves",tono:"Tonómetros"};
/* Rayos X: consultas del Notion (categoría Rayos X) */
FAQ.push(
 {grp:"xray",marca:"POSKOM",modelo:"VET20-BT",t:"Aparece el número 32 en el display",s:["Indica que se activó la función DEADMAN.","Causa: se soltó el botón del hand switch antes de que terminara el tiempo de exposición, así que la salida real de rayos X fue menor a la programada."],url:NP("35971858642d81d6bb95d0bb1a26bc04")},
 {grp:"xray",marca:"DAWEI",modelo:"RV32AB",t:"Error ER169",s:["Error de puesta a tierra mal colocada.","Revisar todas las conexiones a tierra del equipo."],url:NP("35971858642d817196a7f4c64eb67fa5")},
 {grp:"xray",marca:"DAWEI",modelo:"RV32AB",t:"Error ER152",s:["Demasiadas exposiciones consecutivas a alto voltaje en menos de 1 minuto.","Dejar enfriar el equipo y espaciar los disparos."],url:NP("35971858642d81b4abc5de04155c742d")},
 {grp:"xray",marca:"DAWEI",modelo:"RV32AB",t:"Tamaño del equipo",s:["Total: 140 cm de largo × 72 cm de ancho × 195 cm de alto.","Mesa radiográfica: 140 × 72 cm; altura de la mesa desde el piso: 78 cm.","Altura de la columna: 194,6 cm."],url:NP("3c671858642d80c390a6cc6d5bac6c97")},
 {grp:"xray",marca:"DAWEI",modelo:"Todos",t:"No aparecen parámetros en el software",s:["Verificar la conexión del cable RS232: lo más probable es que esté mal conectado con la signal box."],url:NP("3f871858642d805eb957f3bfa85a841f")},
 {grp:"xray",marca:"IRAY",modelo:"Canis 2",t:"Duración de la batería",s:["Disparos por carga completa:","10 mAs → 90 disparos · 5 mAs → 140 · 3,2 mAs → 250 · 1 mAs → 600."],url:NP("35971858642d8132bc32f38be1db5f3a")},
 {grp:"xray",marca:"VETOO",modelo:"RV 5A",t:"Rangos de trabajo de kV, mA, ms y mAs",s:["kV: 40 a 125 kV.","mA: 5 a 100 mA.","ms: 1 a 10.000 ms.","mAs: 0,1 a 320 mAs."],url:NP("3c971858642d80058bc4ff75dad45ffa")}
);
const RX=(id,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic="xray";return i};
ITEMS.push(
  RX("poskom-vet20bt","Poskom","VET20BT","Equipo de rayos X",{marca:"POSKOM",m:["vet20"]}),
  RX("ecoray-90bt","Ecoray","90BT","Equipo de rayos X",{marca:"ECORAY",m:["90"]}),
  RX("dawei-rv32ab","Dawei","RV32A/B","Equipo de rayos X",{marca:"DAWEI",m:["rv32ab","rv32a"]}),
  RX("dawei-rv32c","Dawei","RV32C","Equipo de rayos X",{marca:"DAWEI",m:["rv32c"]}),
  RX("dawei-rv32d","Dawei","RV32D","Equipo de rayos X",{marca:"DAWEI",m:["rv32d"]}),
  RX("canis-2","Canis","Canis 2","Equipo de rayos X",{marca:"IRAY",m:["canis 2"]}),
  RX("canis-5c","Canis","Canis 5C","Equipo de rayos X",{marca:"IRAY",m:["canis 5"]}),
  RX("dawei-rv5c","Dawei","RV 5C","Equipo de rayos X",{marca:"DAWEI",m:["rv5c","rv 5c","rv-5c"]}),
  RX("vetoo-rv5a","Vetoo","RV-5A","Equipo de rayos X",{marca:"VETOO",m:["5a"]}),
  RX("vetoo-jkcb101","Vetoo","JK-CB101","Equipo de rayos X",{marca:"VETOO",m:["cb101","cb-101"]}),
  RX("poskom-pxp50hf1","Poskom","PXP50HF1","Equipo de rayos X",{marca:"POSKOM",m:["pxp"]}),
  RX("dsj-portatil-dp","DSJ","Portátil DP","Equipo de rayos X",{marca:"DSJ",m:["dp"]}),
  RX("dsj-rodante-rx","DSJ","Rodante RX","Equipo de rayos X",{marca:"DSJ",m:["rodante"]})
);
/* Ecógrafos: consultas del Notion (las páginas de contraseñas no se copian) */
FAQ.push(
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Modelos de celular compatibles",s:["Marcas probadas: Huawei (Honor 9, V9, V10, Honor Play, Mate 9, P20, Mate 10), Samsung (S8, S9, S9+), Xiaomi (5s Plus, MLX2, 8, 6X), OnePlus (3T, 5T) y LG (V20).", "Requisitos: procesador Snapdragon 820 o superior (o Kirin 960 o superior), puerto USB-C con OTG, OpenCL 1.2 o superior y Android 6.0 o superior."],url:NP("35971858642d81459dd8ea219a4d4536")},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Problema de conexión en la imagen",s:["Cancelar las actualizaciones automáticas de la tablet."],url:NP("35971858642d8191aabac9449c1aefc3"),vid:true,link:["Software de servicio (Drive)","https://drive.google.com/file/d/1XTFzX85ir_lfWydzYz80_gj760_zw5wM/view"]},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Se congela (freeze) de forma intermitente",s:["En Configuraciones: SAVER → NEVER.", "INTELLIGENT FREEZING → NO."],url:NP("35971858642d81db86ecd46850a207b5")},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Cambiar de transductor en el software",s:["Abrir la app con el equipo conectado y encender el ecógrafo.", "Verificar que la conexión sea correcta.", "Ir a configuración (botón BMV, arriba a la izquierda) → System Information.", "Presionar System Maintenance e ingresar la contraseña de mantenimiento."],url:NP("37971858642d80b7bdb4cc8e8a2ed10e"),pass:true},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Celulares compatibles con gafas",s:["La lista completa está en la página de Notion. Incluye modelos de Huawei (Mate y Pura), Samsung (Galaxy S9 a S23, Note 8 a 20, Z Fold 3), Honor (Magic), Xiaomi (13 Ultra a 15, MIX Fold) y LG (V50, V60, G8)."],url:NP("37a71858642d80a4af55fd011e95dfb6")},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Mantener los parámetros de forma permanente",s:[],url:NP("38a71858642d80ac96cbfd4161d77a44"),vid:true},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Cómo se guardan los videos",s:["Mantener presionado 3 segundos el ícono de guardar (disquete)."],url:NP("39171858642d80c8b7c9f5c659fc20de"),img:true},
 {grp:"eco",marca:"BMV",modelo:"S5 Plus",t:"Largo del cable",s:["180 cm (1,8 m)."],url:NP("39171858642d80eeb3e7f402cb0e0411")},
 {grp:"eco",marca:"CHISON",modelo:"SonoAir",t:"Desactivar el control de cuentas",s:["Seguir el video de configuración."],url:NP("35971858642d81ce880fd5d3dca77276"),pass:true},
 {grp:"eco",marca:"CHISON",modelo:"SonoAir30",t:"Actualizar el software del SonoAir30",s:["Seguir los pasos del manual de Chison para la actualización."],url:NP("37471858642d8075a823ee4e59cc184d"),link:["Abrir la presentación en el Drive","https://docs.google.com/presentation/d/1VVs-7pEZq59bpifaNOIsHpr90xN1tkWS/edit"]},
 {grp:"eco",marca:"CHISON",modelo:"SonoAir 30",t:"¿Admite sonda lineal transrectal?",s:["Sí."],url:NP("38f71858642d802bb1bcca20df5ebb2f")},
 {grp:"eco",marca:"CHISON",modelo:"ECO2",t:"Iniciales de las mediciones calculadas",s:["Abdomen: CBD (colédoco), GB wall (pared vesicular), Liver Length (longitud del hígado), Pro/Mid/Distal Aorta (aorta proximal, media y distal), Spleen (bazo), Renal Vol. Rt/Lt (volumen renal derecho/izquierdo), LIliac Rt/Lt (ilíaca común derecha/izquierda).", "Obstétricas: GS (saco gestacional), CRL (longitud céfalo-caudal), BPD (diámetro biparietal), HC (circunferencia cefálica), AC (circunferencia abdominal), Fetal Biological (parámetros biológicos fetales), Fetal Long Bones (huesos largos), Fetal Cranium (cráneo fetal).", "OB Others: EFBW (peso fetal estimado), AFI (índice de líquido amniótico), FBP (perfil biofísico fetal), Cervical Length (longitud cervical)."],url:NP("38f71858642d80e885f9f5cb5d216743")},
 {grp:"eco",marca:"CHISON",modelo:"Eco 2",t:"Agregar notas a un estudio ya guardado",s:["Botón de visualización de estudios → Archivo → elegir el estudio → Continuar examen.", "Activar el cursor con el botón y elegir la imagen a editar.", "Ahí se pueden agregar medidas, notas, etc."],url:NP("39c71858642d80fa822dd8f225197133")},
 {grp:"eco",marca:"CHISON",modelo:"Eco 2",t:"Tomar medidas obstétricas",s:["Hay un video en el Drive (ver la página de Notion)."],url:NP("39e71858642d80c18d6ae9d7f5fef44f")},
 {grp:"eco",marca:"CHISON",modelo:"eco 6",t:"Poner un logo en los reportes",s:["Hay un video y una guía en PDF del procedimiento."],url:NP("3b371858642d806ea370ccee0964abc5"),link:["Ver el video en el Drive","https://drive.google.com/file/d/1OSyWgJlzwSSomzJ1rThgUnxfjYioO-4Z/view"]},
 {grp:"eco",marca:"CHISON",modelo:"ECO2,ECO6",t:"Rangos de peso de las tallas al elegir el transductor",s:["S: menos de 5 kg · M: 5 a 10 kg · L: 10 a 15 kg."],url:NP("3c671858642d807ba01fe56955025ed3")},
 {grp:"eco",marca:"CHISON",modelo:"ECO2,ECO6",t:"Quitar la tabla amarilla de la pantalla",s:["Hay un video en el Drive (ver la página de Notion)."],url:NP("3c971858642d80c196a4fa1b3479d976")},
 {grp:"eco",marca:"CHISON",modelo:"todos",t:"Activar la «Ñ» en el teclado",s:["Hay un video en el Drive (ver la página de Notion)."],url:NP("3ce71858642d804e9f65db49951471bf")},
 {grp:"eco",marca:"CHISON",modelo:"todos",t:"Cambiar la unidad de las medidas",s:[],url:NP("3ce71858642d80a8af04c6254434f122"),vid:true},
 {grp:"eco",marca:"CHISON",modelo:"eco2, eco6",t:"Memoria del equipo",s:["Memoria interna de 320 GB."],url:NP("3d671858642d80f4a413faf4ffa30373")},
 {grp:"eco",marca:"DAWEI",modelo:"Slite",t:"Barrido de imagen lento o deficiente",s:["Reducir el número de focos a 1 (por defecto suele estar en 4)."],url:NP("35971858642d81bea633f23437b47f43")},
 {grp:"eco",marca:"DAWEI",modelo:"SLITE",t:"Ajustar la rejilla (grid) en la pantalla",s:[],url:NP("3d071858642d801b9230da972b3b2640"),vid:true},
 {grp:"eco",marca:"DAWEI",modelo:"Elite",t:"¿Se puede exponer a gases tóxicos?",s:["No debería haber problemas, salvo una exposición extrema."],url:NP("39571858642d8041b9f1cee8eee90004")},
 {grp:"eco",marca:"DAWEI",modelo:"Elite",t:"¿Es compatible el transductor para grasa dorsal?",s:["No."],url:NP("39571858642d805aaa9dd676c8a13b09")},
 {grp:"eco",marca:"DAWEI",modelo:"Elite",t:"¿Se puede poner termocontraíble o cinta aisladora en el cable del transductor?",s:["Sí, se puede."],url:NP("39571858642d80f2b4a7e5ddd4fd3463")}
);
const ECO=(id,marca,modelo,nk)=>{const i=TEC_ONLY(id,marca,modelo,"Ecógrafo",[],nk);i.ic="eco";return i};
ITEMS.push(
  ECO("bmv-l70","BMV","L70",{marca:"BMV",m:["l70"]}),
  ECO("bmv-s5plus","BMV","S5 Plus",{marca:"BMV",m:["s5"]}),
  ECO("bmv-s7","BMV","S7",{marca:"BMV",m:["s7"]}),
  ECO("bmv-s9","BMV","S9",{marca:"BMV",m:["s9"]}),
  ECO("bmv-s10","BMV","S10",{marca:"BMV",m:["s10"]}),
  ECO("chison-eco1","Chison","ECO1",{marca:"CHISON",m:["eco1","eco 1"]}),
  ECO("chison-eco2","Chison","ECO2",{marca:"CHISON",m:["eco2","eco 2"]}),
  ECO("chison-eco6","Chison","ECO6",{marca:"CHISON",m:["eco6","eco 6"]}),
  ECO("chison-sonoair","Chison","SonoAir",{marca:"CHISON",m:["sonoair"]}),
  ECO("chison-sonoeye","Chison","SonoEye",{marca:"CHISON",m:["sonoeye"]}),
  ECO("chison-max7vet","Chison","Sono Max7 Vet",{marca:"CHISON",m:["max7"]}),
  ECO("dawei-s1","Dawei","S1",{marca:"DAWEI",m:["s1"]}),
  ECO("dawei-slite","Dawei","SLITE",{marca:"DAWEI",m:["slite"]}),
  ECO("dawei-elite","Dawei","ELITE",{marca:"DAWEI",m:["elite"]}),
  ECO("dawei-y6","Dawei","Y6",{marca:"DAWEI",m:["y6"]}),
  ECO("kaixin-rku10","Kaixin","RKU10 / BOVI10",{marca:"KAIXIN",m:["rku10","bovi10"]}),
  ECO("kaixin-v1","Kaixin","V1",{marca:"KAIXIN",m:["v1"]}),
  ECO("medisono","Medisono","Medisono (general)",{marca:"MEDISONO",m:[""]}),
  ECO("sonoscape","SonoScape","SonoScape (general)",{marca:"SONOSCAPE",m:[""]}),
  ECO("chison-qbit3","Chison","QBit 3",{marca:"CHISON",m:["qbit 3","qbit3"]}),
  ECO("chison-qbit5","Chison","QBit 5",{marca:"CHISON",m:["qbit 5","qbit5"]}),
  ECO("chison-qbit7","Chison","QBit 7",{marca:"CHISON",m:["qbit 7","qbit7"]}),
  ECO("chison-qbit9","Chison","QBit 9",{marca:"CHISON",m:["qbit 9","qbit9"]}),
  ECO("edan-ax3vet","Edan","AX3vet",{marca:"EDAN",m:["ax3"]}),
  ECO("edan-ax9vet","Edan","AX9vet",{marca:"EDAN",m:["ax9"]}),
  ECO("edan-dus60vet","Edan","DUS60vet",{marca:"EDAN",m:["dus60","dus 60"]}),
  ECO("edan-lx3vet","Edan","LX3vet",{marca:"EDAN",m:["lx3"]}),
  ECO("edan-lx6vet","Edan","LX6vet",{marca:"EDAN",m:["lx6"]}),
  ECO("edan-lx9vet","Edan","LX9vet",{marca:"EDAN",m:["lx9"]}),
  ECO("edan-u60vet","Edan","U60vet",{marca:"EDAN",m:["u60"]}),
  ECO("medify-i1","Medify","i1",{marca:"MEDIFY",m:["i1"]}),
  ECO("medify-i3","Medify","i3",{marca:"MEDIFY",m:["i3"]}),
  ECO("medify-i10","Medify","i10",{marca:"MEDIFY",m:["i10"]})
);
/* Endoscopía: consultas del Notion (las contraseñas quedan solo en Notion) */
FAQ.push(
 {grp:"endo",marca:"AOHUA",modelo:"OR100",t:"Actualizar el firmware (OR-100 y OR-160)",s:["Los links de descarga del firmware y sus contraseñas están en la página de Notion."],pass:true,url:NP("36f71858642d80baa45ce459c81dd58e")},
 {grp:"endo",marca:"AOHUA",modelo:"OR-100",t:"Exportar estudios o vaciar la memoria",s:["Software nuevo: tocar la sección de datos del paciente para abrir «Data Browser» → pestaña «Local» → seleccionar los estudios.","Para exportar: conectar un pendrive al USB y presionar «Export».","Para borrar: presionar «Delete».","Software viejo: arriba, carpeta «Paciente» → pestaña «Browser» → «Data Browser». El resto es igual."],link:["Ver el video en el Drive","https://drive.google.com/drive/folders/1x5B5dbalD2yKjzwRHrOOI2P1CUXdotUD"],url:NP("3b871858642d800cbd7becfff7d199b5")},
 {grp:"endo",marca:"AOHUA",modelo:"OR-100",t:"Limpieza y prueba de fuga",s:["Hay un video del procedimiento."],link:["Ver el video","https://www.youtube.com/watch?v=qOW4vOS_3yI"],url:NP("3b871858642d8043b96ffa0d08b5aa1b")},
 {grp:"endo",marca:"AOHUA",modelo:"MEV",t:"¿La sonda es fija?",s:["Sí, no es intercambiable."],url:NP("39f71858642d802ca1cfd128a8dd531d")}
);
const ENDO=(id,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic="endo";return i};
ITEMS.push(
  ENDO("aohua-dev3112","Aohua","DEV3112","Broncoscopio",{marca:"AOHUA",m:["dev3112"]}),
  ENDO("aohua-or100","Aohua","OR100","Endoscopio",{marca:"AOHUA",m:["or100","or-100"]}),
  ENDO("aohua-sondas","Aohua","Sondas","Sondas de endoscopía",{marca:"AOHUA",m:["sonda"]}),
  ENDO("aohua-rigido","Aohua","Endoscopio rígido","Endoscopio rígido",{marca:"AOHUA",m:["rígido","rigido"]}),
  ENDO("aohua-mve9215","Aohua","MVE 9215","Endoscopio portátil",{marca:"AOHUA",m:["mev","mve"]}),
  ENDO("hugemed","Hugemed","Hugemed (general)","Endoscopio",{marca:"HUGEMED",m:[""]}),
  ENDO("aohua-vet1200","Aohua","VET1200","Endoscopio",{marca:"AOHUA",m:["vet1200","vet 1200"]}),
  ENDO("aohua-6010q","Aohua","6010Q","Endoscopio",{marca:"AOHUA",m:["6010"]}),
  ENDO("bmv-aniviz","BMV","Aniviz","Endoscopio",{marca:"BMV",m:["aniviz"]})
);
/* Arcos en C y tomógrafos (por ahora solo carpetas del Drive) */
const G2=(id,ic,marca,modelo,equipo)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],{marca:"—",m:[]});i.ic=ic;return i};
ITEMS.push(
  G2("arco-c","carm","Marca a confirmar","Arco en C (general)","Arco en C"),
  G2("vct-905plus","ct","Marca a confirmar","vCT-905 Plus","Tomógrafo"),
  G2("vct-915","ct","Marca a confirmar","vCT-915","Tomógrafo"),
  G2("neusoft","ct","Neusoft","Neusoft (general)","Tomógrafo"),
  G2("turbottom","ct","Marca a confirmar","Turbottom 1S / 3S","Tomógrafo"),
  G2("bmv-aig","insem","BMV","AIG","Pistola de inseminación")
);
/* Soporte y monitoreo: consultas del Notion (las contraseñas quedan solo en Notion) */
FAQ.push(
 {grp:"monitor",marca:"EDAN",modelo:"X10",t:"Impresoras compatibles",s:["HP LaserJet P2055dn.", "HP LaserJet Pro 400 M401n.", "HP LaserJet 600 M602."],url:NP("37671858642d802a9fdfcf274297bf78")},
 {grp:"monitor",marca:"EDAN",modelo:"X10",t:"Vincular HL7 (conectividad)",s:["El procedimiento está en un archivo del Drive."],url:NP("39571858642d80649d49f024c501b637"),link:["Abrir el archivo en el Drive","https://drive.google.com/file/d/1p2thOHMRFpZZh1rMViwjITZUOmWHCqXv/view"]},
 {grp:"monitor",marca:"EDAN",modelo:"10",t:"¿Se pueden mantener los límites de alarma entre pacientes?",s:["Sí: hay que crear perfiles nuevos, donde se guardan esos límites.", "En la carpeta de capacitación del X10 hay dos videos: «Cómo crear perfiles nuevos» y «Cómo ingresar perfiles»."],url:NP("39571858642d808db907c30546fa2ec4"),link:["Abrir la carpeta de videos","https://drive.google.com/drive/folders/1giaUlpEZUpHFZejq3VKBf2bMjj2EAa61"]},
 {grp:"monitor",marca:"EDAN",modelo:"X10",t:"Módulo de capnografía",s:[],url:NP("3c671858642d80c5aff0d29bde164a33"),img:true},
 {grp:"monitor",marca:"EDAN",modelo:"todos",t:"Descargar datos del paciente a un pendrive",s:["Para guardar en el pendrive: Menú → Func Común → Alm Datos → elegir la unidad USB → Salida. El equipo pide la contraseña de usuario; si guarda bien, aparece el símbolo en pantalla.", "Para pasar el historial: conectar el pendrive (formateado en FAT) → Menú → Resumen → Historial de paciente.", "Elegir un paciente y «Exportar datos actuales», o «Exp. todos datos» para sacar todo. Pide la contraseña de usuario y avisa que son datos privados.", "Al terminar, no sacar el pendrive directo: Menú → Disp. extraíble → Expulsar, y recién ahí retirarlo."],url:NP("3ca71858642d806e839cd9a9ce64b6e7")},
 {grp:"bomba",marca:"ENMIND",modelo:"V3",t:"Error de sistema 2",s:["Menú → System Information → System Maintenance (con la contraseña de mantenimiento) → Sensor Information.", "En la primera línea, poner la velocidad del motor en 5000 RPM, abrir la puerta de la bomba y encender el equipo.", "Ver si las aspas de la bomba giran.", "Si giran, mirar en la pantalla si la señal del motor cambia 1-0-1."],url:NP("36871858642d801aaf67c4a663147411"),pass:true},
 {grp:"bomba",marca:"ENMIND",modelo:"V3",t:"Cambiar el idioma",s:["Encender el equipo → Menú → Sistema → Idioma, y elegir el que se quiera."],url:NP("37a71858642d8000974be693bbadec53")},
 {grp:"bomba",marca:"ENMIND",modelo:"V3",t:"Velocidad mínima de infusión",s:["0,1 ml/h en modo general.", "Paso mínimo de ajuste: 0,01 ml/h por debajo de 100 ml/h; 0,1 ml/h entre 100 y 1000 ml/h; 1 ml/h desde 1000 ml/h."],url:NP("38971858642d80d6bb7fe9de5d04904a")},
 {grp:"bomba",marca:"ENMIND",modelo:"S7P",t:"Cómo calibrar",s:[],url:NP("35971858642d8187b4e6dd6d9d89ee53"),vid:true,link:["Video en YouTube","https://www.youtube.com/watch?v=DAV_09dE7ok"]},
 {grp:"bomba",marca:"ENMIND",modelo:"S3, S7",t:"Modos de infusión: S3 y S7",s:["S3 · Modo ml/h: se configuran la velocidad, el volumen a infundir y el tiempo; al ingresar dos valores, la bomba calcula el tercero.", "S3 · Modo por peso corporal: calcula la velocidad y el tiempo de infusión según el peso del paciente, la concentración del medicamento y la dosis indicada.", "S3 · Modo de dosis de carga: administra primero una dosis a mayor velocidad durante un tiempo determinado y después sigue a velocidad de mantenimiento hasta completar el volumen programado.", "S7 · Tiene esos mismos tres modos y suma: TIVA (dosis inicial de carga y después pasa sola a una dosis de mantenimiento), Ramp Up/Down (sube y baja la velocidad de forma progresiva en los tiempos programados), secuencial (hasta cinco etapas, cada una con su velocidad y su tiempo), Relay (relevo entre varias bombas conectadas a una estación de infusión EN-D7), biblioteca de medicamentos (limita la infusión según los parámetros de seguridad del fármaco elegido) y TCI (ajusta la velocidad para alcanzar y mantener una concentración objetivo)."],url:NP("3ac71858642d80dc9b1de54070bc7a2d")},
 {grp:"anest",marca:"RWD",modelo:"R420",t:"Falla del sensor de presión (error en la lectura)",s:["Las piezas están insertadas demasiado profundo y la parte negra bloquea el tubo."],url:NP("36d71858642d80489790c9c7f390d42d"),img:true},
 {grp:"anest",marca:"RWD",modelo:"R420",t:"¿Se puede bajar la FiO₂ en el R420?",s:["El R420 es un ventilador con turbina eléctrica: no consume gas de accionamiento y el oxígeno no pasa por sus tuberías internas.", "La FiO₂ la define la máquina de anestesia conectada: se ajusta con su flujómetro y su vaporizador, no desde el ventilador (vale para R420, R420-Plus y R420-Pro)."],url:NP("37571858642d80629c77eef0c8be6b0f")},
 {grp:"anest",marca:"RWD",modelo:"r420",t:"Error en la prueba de hermeticidad",s:["Verificar que el equipo esté enchufado a la corriente y no funcionando a batería.", "Verificar que todas las tubuladuras de la mesa estén tapadas (conectadas a la mesa).", "Verificar que la línea que sale de la trampa de capno esté desconectada."],url:NP("3dc71858642d80beab20d13cfaae121f")},
 {grp:"anest",marca:"RWD",modelo:"todos",t:"¿Cuándo está cerrada la válvula APL?",s:["Cerrada significa que está al máximo (en la R650, en 70)."],url:NP("3dc71858642d806e9206f15dcdede6a3")},
 {grp:"o2",marca:"CANTA",modelo:"VH5",t:"Cambiar el filtro interno",s:["Retirar la tapa del filtro de entrada.", "Girar el filtro en la dirección de la flecha y sacar el filtro de papel; limpiarle el polvo con un soplador.", "Volver a colocarlo en su lugar."],url:NP("3a771858642d80a694bde126e365205f"),img:true},
 {grp:"o2",marca:"CANTA",modelo:"VH5",t:"Se apagó de golpe por una falla eléctrica",s:["Cuando hay una falla en el circuito de alimentación salta el botón de reset: presionarlo para que vuelva la alimentación."],url:NP("3d071858642d802c9fcbdecee19736d2")}
);
const SOP=(id,ic,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic=ic;return i};
ITEMS.push(
  SOP("edan-x8","monitor","Edan","X8","Monitor multiparamétrico",{marca:"EDAN",m:["x8"]}),
  SOP("edan-x10","monitor","Edan","X10","Monitor multiparamétrico",{marca:"EDAN",m:["10"]}),
  SOP("edan-x12","monitor","Edan","X12","Monitor multiparamétrico",{marca:"EDAN",m:["x12"]}),
  SOP("suntech","monitor","Suntech","Suntech (general)","Monitor",{marca:"SUNTECH",m:[""]}),
  SOP("rwd-r660","anest","RWD","R660","Máquina de anestesia",{marca:"RWD",m:["r660"]}),
  SOP("rwd-r650","anest","RWD","R650","Máquina de anestesia",{marca:"RWD",m:["r650"]}),
  SOP("rwd-r610","anest","RWD","R610","Máquina de anestesia",{marca:"RWD",m:["r610"]}),
  SOP("rwd-r420","anest","RWD","R420","Ventilador de anestesia",{marca:"RWD",m:["r420"]}),
  SOP("rwd-rmc2","capno","RWD","RM-C2","Capnógrafo",{marca:"RWD",m:["rm-c2","rmc2"]}),
  SOP("enmind-v3","bomba","Enmind","V3","Bomba de infusión",{marca:"ENMIND",m:["v3"]}),
  SOP("enmind-v7","bomba","Enmind","V7","Bomba de infusión",{marca:"ENMIND",m:["v7"]}),
  SOP("enmind-s3","bomba","Enmind","S3","Bomba de infusión",{marca:"ENMIND",m:["s3"]}),
  SOP("canta-vh5","o2","Canta","VH5","Concentrador de oxígeno",{marca:"CANTA",m:["vh5"]}),
  SOP("rwd-roc5a","o2","RWD","ROC5A","Concentrador de oxígeno",{marca:"RWD",m:["roc5"]}),
  SOP("mascaras","mask","Marca a confirmar","Máscaras (general)","Máscaras",{marca:"—",m:[]}),
  SOP("rwd-rsv","anest","RWD","RSV","Máquina de anestesia",{marca:"RWD",m:["rsv"]}),
  SOP("rwd-640","anest","RWD","640","Máquina de anestesia",{marca:"RWD",m:["640"]}),
  SOP("rwd-580s","anest","RWD","580S","Máquina de anestesia",{marca:"RWD",m:["580"]}),
  SOP("enmind-s7p","bomba","Enmind","S7P","Bomba de infusión",{marca:"ENMIND",m:["s7p"]}),
  SOP("dawei-aim100","bomba","Dawei","AIM-100","Bomba de infusión",{marca:"DAWEI",m:["aim-100","aim100"]}),
  SOP("dawei-aip200","bomba","Dawei","AIP-200","Bomba de infusión",{marca:"DAWEI",m:["aip-200","aip200"]}),
  SOP("contec-ecg100vet","ecg","Contec","ECG 100vet","Electrocardiógrafo",{marca:"CONTEC",m:["ecg100","ecg 100"]}),
  SOP("contec-ecg300vet","ecg","Contec","ECG 300vet","Electrocardiógrafo",{marca:"CONTEC",m:["ecg300","ecg 300"]}),
  SOP("edan-ve1200","ecg","Edan","VE-1200","Electrocardiógrafo",{marca:"EDAN",m:["ve-1200","ve1200"]})
);
/* Mobiliario: consultas del Notion */
FAQ.push(
 {grp:"mesa",marca:"HAYEAPET",modelo:"HVOT 003",t:"Especificaciones técnicas",s:["Acero inoxidable 304. Peso: 167 kg. Paquete final: 1520 × 800 × 1040 mm.", "Mesa de 140 × 65 cm; altura de 76 a 106 cm.", "Superficie V-TOP: se pliega a lo largo, en el centro, hasta 45°. Trendelenburg hasta 15°. Todo se regula por control remoto.", "Trae bandeja porta-instrumental regulable, porta suero y dos barandas laterales para hasta 4 juegos de anclaje de correas. Tiene ruedas o topes de goma para dejarla fija.", "No tiene termorregulación. Ideal para cirugía de tejidos blandos, traumatología y procedimientos que requieren drenaje y estabilidad."],url:NP("39f71858642d808b83aacdcf55235d4d")},
 {grp:"mesa",marca:"HAYEAPET",modelo:"HVOT001 - HVOT003",t:"Altura mínima y máxima",s:["HVOT-001: de 450 a 1000 mm; carga máxima 90 kg; sin ruedas.", "HVOT-003: de 760 a 1060 mm; carga máxima 100 kg; con ruedas."],url:NP("3c371858642d801e9e87d7fe9e710cc3")}
);
const MOB=(id,ic,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic=ic;return i};
ITEMS.push(
  MOB("hayeapet-jaulas","cage","Hayeapet","Jaulas Hayeapet (general)","Jaula de internación",{marca:"HAYEAPET",m:["jaula"]}),
  MOB("rwd-cu510","cage","RWD","CU510","Jaula de internación",{marca:"RWD",m:["cu510"]}),
  MOB("rwd-cu519","cage","RWD","CU519 / CU520","Jaula de internación",{marca:"RWD",m:["cu519","cu520"]}),
  MOB("hayeapet-hvot003","mesa","Hayeapet","HVOT-003","Mesa quirúrgica",{marca:"HAYEAPET",m:["hvot 003","hvot003","hvot-003"]}),
  MOB("hayeapet-hvot001","mesa","Hayeapet","HVOT-001","Mesa quirúrgica",{marca:"HAYEAPET",m:["hvot001","hvot 001","hvot-001"]}),
  MOB("mesa-hwb101","mesa","Marca a confirmar","HWB-101","Mesa",{marca:"—",m:[]}),
  MOB("mesa-hdt001","mesa","Marca a confirmar","HDT-001","Mesa",{marca:"—",m:[]}),
  MOB("dawei-asl500","lamp","Dawei","ASL-500","Lámpara cialítica",{marca:"DAWEI",m:["asl"]})
);
/* Odontología */
const ODO=(id,ic,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic=ic;return i};
ITEMS.push(
  ODO("rwd-du2000","dental","RWD","DU-2000","Unidad dental",{marca:"RWD",m:["du-2000","du2000"]}),
  ODO("rwd-dpro","dental","RWD","D-PRO","Unidad dental",{marca:"RWD",m:["d-pro","dpro"]}),
  ODO("rwd-ds","dental","RWD","D-S","Unidad dental",{marca:"RWD",m:["d-s "]}),
  ODO("rwd-x5000","dentrx","RWD","X5000 CMOS","Radiología dental",{marca:"RWD",m:["x5000"]}),
  ODO("rwd-dsw","cav","RWD","D-SW","Cavitador dental",{marca:"RWD",m:["d-sw"]}),
  ODO("senmy-n101","cav","Senmy","N101","Cavitador dental",{marca:"SENMY",m:["n101"]}),
  ODO("rwd-dprime","cav","RWD","D-Prime","Cavitador dental",{marca:"RWD",m:["d-prime","dprime"]})
);
/* Cirugía y rehabilitación: consultas del Notion
   (la página "Sonido modo Standby" del WarmAir está vacía en el Notion: no se carga hasta que tenga contenido) */
FAQ.push(
 {grp:"usurg",marca:"DAWEI",modelo:"AUS-200",t:"¿El problema está en el transductor o en la pinza?",s:[],url:NP("3b871858642d80c09943f4554e25bdd0"),vid:true,link:["Video en el Drive","https://drive.google.com/drive/folders/1-10ljMh49G_s0f3ZCULMs1jkIl81fZUN"]}
);
const CIR=(id,ic,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic=ic;return i};
ITEMS.push(
  CIR("dawei-aus200","usurg","Dawei","AUS-200 Vet","Bisturí ultrasónico",{marca:"DAWEI",m:["aus-200","aus200"]}),
  CIR("lumsail-bscol1","co2","Lumsail","BS-COL1","Láser de CO₂",{marca:"LUMSAIL",m:["col1"]}),
  CIR("bluesao-warmair","warm","Bluesao","WarmAir Vet","Colchón térmico",{marca:"BLUESAO",m:["warmair"]}),
  CIR("rwd-rlt16","laser","RWD","RLT-16","Equipo de terapia láser",{marca:"RWD",m:["rlt-16","rlt16","rlt 16"]}),
  CIR("rwd-rlt24","laser","RWD","RLT-24","Equipo de terapia láser",{marca:"RWD",m:["rlt-24","rlt24","rlt 24"]}),
  CIR("superstarmed-eco800bii","usurg","SuperStarMed","ECO-800-BII","Bisturí",{marca:"SUPERSTARMED",m:["eco-800","eco800"]}),
  CIR("biobase-a18vet","autoclave","Biobase","A18vet","Autoclave",{marca:"BIOBASE",m:["a18"]}),
  CIR("biobase-a23vet","autoclave","Biobase","A23vet","Autoclave",{marca:"BIOBASE",m:["a23"]})
);
/* Laboratorio clínico: por ahora hay una carpeta del Drive por tipo de equipo (sin modelos separados) */
const LAB=(id,ic,marca,modelo,equipo)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],{marca:"—",m:[]});i.ic=ic;return i};
ITEMS.push(
  LAB("lab-agitadores","agit","Marca a confirmar","Agitadores (general)","Agitador"),
  LAB("edan-gases","gas","Edan","Analizadores de gases (general)","Analizador de gases"),
  LAB("edan-hemato","hema","Edan","Analizadores hematológicos (general)","Analizador hematológico"),
  LAB("lab-centrifugas","centri","Marca a confirmar","Centrífugas (general)","Centrífuga"),
  LAB("lab-microscopios","micro","Marca a confirmar","Microscopios (general)","Microscopio")
);
/* Traumatología: fichas presentadas; las carpetas del Drive se cargan cuando estén disponibles */
const TRA=(id,ic,modelo,equipo)=>{const i=TEC_ONLY(id,"Marca a confirmar",modelo,equipo,[],{marca:"—",m:[]});i.ic=ic;return i};
ITEMS.push(
  TRA("tra-motores","motor","Motores (general)","Motor quirúrgico"),
  TRA("tra-set-prcl","prcl","Set PRCL","Set quirúrgico"),
  TRA("tra-set-tplo","tplo","Set TPLO","Set quirúrgico"),
  TRA("tra-instrumental","instr","Instrumental general","Instrumental quirúrgico")
);
/* Oftalmología */
const OFT=(id,ic,marca,modelo,equipo,nk)=>{const i=TEC_ONLY(id,marca,modelo,equipo,[],nk);i.ic=ic;return i};
ITEMS.push(
  OFT("tonometro-fa800","tono","Marca a confirmar","FA-800","Tonómetro",{marca:"—",m:[]})
);
/* Productos discontinuados: para pasar un modelo a esa línea, agregarle disc:true (ver src/lib/catalogo.js) */
/* iRay: qué consultas del Notion le corresponden a cada ficha */
const setNk=(id,nk)=>{const i=ITEMS.find(x=>x.id===id);if(i)i.nk=nk};
setNk("mars-1417v",{marca:"IRAY",m:["mars"]});setNk("mars-1717v",{marca:"IRAY",m:["mars"]});setNk("venu-1717xv",{marca:"IRAY",m:["venu"]});
ITEMS.filter(i=>i.nk).forEach(i=>{
  const G=f=>(f.grp||"detector")===i.ic;
  const own=FAQ.filter(f=>G(f)&&f.marca===i.nk.marca&&(/^todos$/i.test(f.modelo)||i.nk.m.some(m=>f.modelo.toLowerCase().includes(m))));
  const gen=FAQ.filter(f=>G(f)&&f.marca==="Todos");
  i.tec.prob=[...own,...gen].map(f=>({...f,ap:f.marca==="Todos"?"Todos los "+GRP[i.ic].toLowerCase():/^todos$/i.test(f.modelo)?"Todos los "+i.marca:(f.modelo.toLowerCase().startsWith(i.marca.toLowerCase())?f.modelo:i.marca+" "+f.modelo.replace(/\s*,\s*/g," y "))}));
  if(!i.src.some(s=>s[1]===NOTION_DB))i.src.push(["FAQs Técnicos - Medify (Notion)",NOTION_DB]);
});
/* Carpetas del Drive de Medify por equipo: [tipo, nombre, link] · sdNone = no hay información cargada */
const SDL={
 "venu-1717xv":[["inst","Instalación","https://drive.google.com/drive/folders/1fji7i4dFP8HUetI4AAz-91Y3S-7Pf6VJ"],["cap","Capacitación","https://drive.google.com/drive/folders/13nhjk7njBwrMXeggCgU8a2DEbuh9Wt1b"],["man","Manual","https://drive.google.com/drive/folders/1EyrFnLZjU8RbX9QdqOynzCskxyhdCctI"]],
 "mars-1417v":[["inst","Instalación","https://drive.google.com/drive/folders/1CgnAzUTiPfAvGIRQz8VJ_2SfSW0RuWGd"],["cap","Capacitación","https://drive.google.com/drive/folders/1s4lt08mzfJ7-tf0HRelDQRCno622hZsG"],["man","Manual","https://drive.google.com/drive/folders/14dvx_oXfaP6X0zvVQFPU6o9Sw81h-fwz"]],
 "luna":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1GXo85NEbcVz3mKp10_ag_duPq96QNSkS"]],
 "swortech":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1VbtBvcFd_lOSogPWogmiwz62wD1_4oti"]],
 "careray-cw750":[["inst","Instalación","https://drive.google.com/drive/folders/1zZkyU9yGmKMeACIAQLQ6F3AcBq7ZL--q"],["cap","Capacitación","https://drive.google.com/drive/folders/1Vx2WCvNZ5nJ9DBMhOeQ2r-tCxuazjKai"],["man","Manual","https://drive.google.com/drive/folders/18THKT9zJ7HFJqj4JwgBLKr9OwmG62PnI"]],
 "careray-cw1500":[["st","Información de servicio técnico","https://drive.google.com/drive/folders/1EITxd9feWD7c2BTPO9Al3cI8gV3qm6aR"]],
 "pixxgen-pixx1417":[["inst","Instalación","https://drive.google.com/drive/folders/1tTTnoNfrpm_f4-Xj1h2LrqRXI0PzhnWH"],["cap","Capacitación","https://drive.google.com/drive/folders/1twsaBeIwPquT5_k1MQvE4zHOriDxz8Ay"],["st","Información de servicio técnico","https://drive.google.com/drive/folders/1Z9aLZOMGog6VZ8sdZEyXmeidMWVloxP0"]],
 "rwd-ds1":[["inst","Instalación","https://drive.google.com/drive/folders/1_MOLMAx83QwliRHjHhn6gwfazSVOX-qr"],["man","Manual","https://drive.google.com/drive/folders/1PjWIQezontvVoTfa8DmpcrWPecEvnhCQ"]],
 "agfa-cr":[["cap","Capacitación","https://drive.google.com/drive/folders/15XceJRH4wGGuES6zbqO_h5pT1X1KIy76"],["man","Manual","https://drive.google.com/drive/folders/12zr57kpFF5kSS9R1NlVXGAVBWV2E86Dj"]],
 "carestream-directview":"none","carestream-vitaflex":"none",
 "poskom-vet20bt":[["man","Manual","https://drive.google.com/drive/folders/1WMneXyTlaMtPpHzHGmOEXZXCKPf6POlE"]],
 "ecoray-90bt":[["man","Manual","https://drive.google.com/drive/folders/1vAphzj_A133552Rg67fT2clv9LcQ4mHT"],["st","Servicio técnico general","https://drive.google.com/drive/folders/1c1IkekpV4J2FH_KouwRiOEtH-U6yMpii"]],
 "dawei-rv32ab":[["inst","Instalación","https://drive.google.com/drive/folders/1TPPWenlO7Ve6sdY61ipGyZPWrjFvVoyq"],["man","Manuales","https://drive.google.com/drive/folders/1vee3IWvQOnBXKa9rQAx3wl_KsfFrZHNd"],["st","Servicio técnico","https://drive.google.com/drive/folders/1xHVtz3uYIue4gSUjc3Rg5U-TMryswkcH"]],
 "dawei-rv32c":[["inst","Instalación","https://drive.google.com/drive/folders/1hWL_t3kSEWz0z0GnMMKyuvYMTQn8mS06"],["cap","Capacitación","https://drive.google.com/drive/folders/1IFr0e-QGkeiviQjsiA9LhY-wk-ycXmr7"]],
 "dawei-rv32d":[["inst","Instalación","https://drive.google.com/drive/folders/1QMTtzC95o4QhLJpPDW5Zj6R5LCIEjDPS"],["man","Manual","https://drive.google.com/drive/folders/1j3tOXq9FLWq_F93ywNFUxLe2DYqN7j5H"]],
 "canis-2":[["inst","Instalación","https://drive.google.com/drive/folders/1f7TOmNiEMHul3Wa6T4oEblm-kSiQOQuZ"],["man","Manual","https://drive.google.com/drive/folders/1D2FgdNL5OKEHyb2Eot7GXiPBuADrRm_N"],["med","Medidas del pie","https://drive.google.com/drive/folders/1v61U14ENmZ110DZEJ4NFW2Ww_lUqyLPL"]],
 "canis-5c":[["man","Manual","https://drive.google.com/drive/folders/1d40oJZzTyDRZwiuE5YX35a9IyOcv_ws2"],["sw","Software","https://drive.google.com/drive/folders/1-V-Co-rHz_4bith6X-GPhNhNFENq13hr"]],
 "dawei-rv5c":[["inst","Instalación","https://drive.google.com/drive/folders/1Gqq0QA6AFn7Y-DVDKZ94mFqhJvc1C3NB"]],
 "dsj-portatil-dp":[["cap","Capacitación","https://drive.google.com/drive/folders/1GXRVYDBZaaQEp5Our0kUJSvoDIPyY8z2"]],
 "dsj-rodante-rx":"none","enmind-v7":"none",
 "rwd-du2000":[["man","Manual","https://drive.google.com/drive/folders/1JKsMnDU7MWa4x685KZZuVDw-fObe8WX1"],["gen","Carpeta general","https://drive.google.com/drive/folders/1FvceRbZkuPZsvwtoIT7Pnhy538y8RuYh"]],
 "rwd-dpro":[["gen","Carpeta general","https://drive.google.com/drive/folders/1paX_DAmnQeBKnRM4Qvw9PTsqe5fa5MFJ"],["man","Manual","https://drive.google.com/drive/folders/1LUMjVi1cwL6lCzQa0EcvQP9j419QyAQL"]],
 "rwd-ds":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1U4uP_0sEgf47V0mnYNyXUsFR__GjCgfB"]],
 "rwd-x5000":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1hnIs0KIX7kjALojDjzHys8sO1W-A_gd0"]],
 "rwd-dsw":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1U4uP_0sEgf47V0mnYNyXUsFR__GjCgfB"]],
 "senmy-n101":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1OaN9O_hell9bi7mZq5kKd3jFUkJDeQKd"]],
 "hayeapet-jaulas":[["gen","Carpeta 1","https://drive.google.com/drive/folders/1Cc2G26T92kbqFoUjySTtB9QSnpGPkGqZ"],["gen","Carpeta 2","https://drive.google.com/drive/folders/1IgODaVufSC8TC8x3xKh3xPVHMWrleoGi"],["gen","Carpeta 3","https://drive.google.com/drive/folders/1pWFrVTdOBOgGWhnwcwJqbnDNblEsiXV6"]],
 "rwd-cu510":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1aPjRuJwROnMu-NMvWhT2WKgR7f0R8L3O"]],
 "rwd-cu519":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1ii490yYUr08l6AC7Jpc45oE9ldAWjAoL"]],
 "hayeapet-hvot003":[["gen","Carpeta 1","https://drive.google.com/drive/folders/1BpD5SVXuOPaKZKJWzgORVlCPztI1zSDw"],["gen","Carpeta 2","https://drive.google.com/drive/folders/1kv5cy-P7KGf_V7RWhhvN3SFmcTgNRE_W"],["gen","Carpeta general de camillas","https://drive.google.com/drive/folders/1W07GoYIvus5qmaa4DBItdbpJR-gynlD3"]],
 "mesa-hwb101":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1AkdCnK2b4ywww-zFoOhEnxpTzuRYNGZl"]],
 "mesa-hdt001":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1PBipzuf7oncEs931GtYVtMm_6S85ICht"]],
 "dawei-asl500":[["inst","Instalación","https://drive.google.com/drive/folders/1ZzEMVx0Zx-cwiJG8f5Fk16svQZvOlCv0"],["man","Manual","https://drive.google.com/drive/folders/1hvlMn5SLaJA5m3GrNKwIMAozhxd2Ya3g"],["mant","Ajuste de tornillos","https://drive.google.com/drive/folders/1K056BxW6D_GRUUvgzHP_Oc7JeqBh_1mg"]],
 "edan-x8":[["cap","Capacitación (con capnografía)","https://drive.google.com/drive/folders/1ovC7KcqHsvYOOToOcokwI1bcZCFhRlHS"]],
 "edan-x10":[["cap","Capacitación","https://drive.google.com/drive/folders/1giaUlpEZUpHFZejq3VKBf2bMjj2EAa61"],["man","Manual","https://drive.google.com/drive/folders/1L-Z1pQ5QNnbisaHAQrI5myTu5jro91l5"],["mant","Guía de mantenimiento","https://drive.google.com/drive/folders/1kySfeUpcrdYpOMCHZpC_IHo97nI5uIAB"],["trb","Troubleshooting","https://drive.google.com/drive/folders/1B00CeTXeZLYnB_c1JZnwiU3IprF-DspD"],["st","Video de servicio técnico","https://drive.google.com/drive/folders/1DA03PpdK7z4z6YDH0jsen0kdEb5bwiSA"]],
 "edan-x12":[["cap","Capacitación y capnografía","https://drive.google.com/drive/folders/1elegIe4oEZlG6t8omQUs7XxDY_gAFtXJ"],["man","Manual","https://drive.google.com/drive/folders/1bfeCUfr15vmlGvByseBfLbqfB69GRpVJ"],["ds","Datasheet","https://drive.google.com/drive/folders/1xFbPc9xDU7iWqOy4VIa6rzNYP-Qs0m-f"],["mant","Guía de mantenimiento","https://drive.google.com/drive/folders/1NCjl_QW84j4DLM9cmbUHUGm-f6VVWznI"],["trb","Troubleshooting","https://drive.google.com/drive/folders/1nGlVVNu7i6EuVithoXZGH-vqpTiaiZxi"]],
 "suntech":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1TO8Y40No_r_n2Aj_EMqIP4zvkSnVlenJ"]],
 "rwd-r660":[["inst","Instalación","https://drive.google.com/drive/folders/1TO8Y40No_r_n2Aj_EMqIP4zvkSnVlenJ"],["man","Manual","https://drive.google.com/drive/folders/1AR4CiZ2vl0ugNBwuxjcRenzeu8zoxk_1"]],
 "rwd-r650":[["cap","Capacitación","https://drive.google.com/drive/folders/1Q8o8g2ESqLmpxEeLn6qDA2P-dkYrobZJ"],["inst","Instalación (1)","https://drive.google.com/drive/folders/1KaB7R-YU0i6hWMDCtI-13iu4I02bJ6su"],["inst","Instalación (2)","https://drive.google.com/drive/folders/1wG88_1MPiKDC3KRhgtW3XSnLD-h80iF9"],["man","Manual","https://drive.google.com/drive/folders/1D2U6MxO0l3xC5uk7u_sJpR4nTNxeeRPE"]],
 "rwd-r610":[["cap","Capacitación","https://drive.google.com/drive/folders/14d7aB7NlDz0BqD6y0-zpjzLyDzTVT7-u"]],
 "rwd-r420":[["inst","Instalación (1)","https://drive.google.com/drive/folders/1EzcLqnvnVa1biktXKjyvrVdmKf0Pj6px"],["inst","Instalación (2)","https://drive.google.com/drive/folders/1h0KRioXE0f1WaXRFJyUS-YsTF3U3dRtU"],["man","Manual","https://drive.google.com/drive/folders/1aPQyv0f17p05aZ94SSZy31btU6HPxRcQ"]],
 "rwd-rmc2":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1TTUdGAogoeaQCmSvlFBxtFBleGIuIZ5L"]],
 "enmind-v3":[["cap","Capacitación","https://drive.google.com/drive/folders/1I2yBuyyamCVJFFZwCm71iMwb7cXeO2W0"],["man","Manual","https://drive.google.com/drive/folders/1fqOg9pSrIwUXagHeNExfQUzKiyztLpec"],["trb","Bugs conocidos","https://drive.google.com/drive/folders/1uU7Q5J-nTMyRGqWcWyIbV_Injd8SuVaM"]],
 "dawei-aus200":[["cap","Capacitación","https://drive.google.com/drive/folders/1-10ljMh49G_s0f3ZCULMs1jkIl81fZUN"],["man","Manual","https://drive.google.com/drive/folders/1uERY1HHMEWMIQt_JROMdfA7D0UVNeSgc"]],
 "lumsail-bscol1":[["cap","Capacitación","https://drive.google.com/drive/folders/1t1j-choySRu71NF-iVXX3bVirq3df1Rw"],["man","Manual","https://drive.google.com/drive/folders/17h_8Kh5d-S7quz8R59cXylAqDcLdWZFZ"],["cal","Calibración","https://drive.google.com/drive/folders/1w07uoVtY2uLEXEuwUjMlk-QbpQH3KsYM"]],
 "bluesao-warmair":[["gen","Carpeta general","https://drive.google.com/drive/folders/1PcoTLPgGhrjzAQ9WGVeiIRoyppnA5Pch"]],
 "rwd-rlt16":[["man","Manual","https://drive.google.com/drive/folders/12YEAKQrTvlXc113WOfHQHpgkPhfeQCbu"]],
 "rwd-rlt24":[["man","Manual","https://drive.google.com/drive/folders/10BPN0pqDUYMbGzr6QY1U2c4m5h5Gtuf8"]],
 "lab-agitadores":[["gen","Carpeta general","https://drive.google.com/drive/folders/1zm3O1P1RuZ8mZ3Db1nZDHEbwhgoP4VOa"]],
 "edan-gases":[["gen","Carpeta general","https://drive.google.com/drive/folders/1jZsmS3-_SfTN_5suoH8FgCCjinTnHCEL"]],
 "edan-hemato":[["gen","Carpeta general","https://drive.google.com/drive/folders/1fZvJcy0YNydHFnw43axHl8_QNgpL_-8B"]],
 "lab-centrifugas":[["gen","Carpeta general","https://drive.google.com/drive/folders/1KL_j-K1QfKWeJJ1-8y3_OWZ6BUysh4AS"]],
 "lab-microscopios":[["gen","Carpeta general","https://drive.google.com/drive/folders/1U83Wb7Yfo_6J71z7vNK9YSEl53hGrlf1"]],
 "enmind-s3":[["cap","Capacitación","https://drive.google.com/drive/folders/1D7IF5Ky--Wz7hN9A-H2KPnUOuGos9QRm"],["man","Manual","https://drive.google.com/drive/folders/1lbqDxhbjPYwnX8tEVEnzESJ3oy3arR-Q"],["st","Servicio técnico general","https://drive.google.com/drive/folders/1rpRan-NG02QqyrNi7Z-D46f8_-ljANhU"]],
 "canta-vh5":[["cap","Capacitación","https://drive.google.com/drive/folders/1FMdJcE1YIZhcC3J2-5yxi3pDMDT6HLA_"],["inst","Instalación","https://drive.google.com/drive/folders/1ycWtiSx0XgpdRsLh3CkCemuiLcw-DaB5"],["man","Manual","https://drive.google.com/drive/folders/1oo5be2nJAfTTV2-5hacebn8PI44iQgG1"],["st","Servicio técnico","https://drive.google.com/drive/folders/12b6tDQLQu_liQsw89y3cLJyc80KojETa"]],
 "rwd-roc5a":[["man","Manual","https://drive.google.com/drive/folders/1kK0juTTey47cTh4kCWKMrJ6oT0OXLWGh"]],
 "mascaras":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1LGLOXv-e7bzS57P0Zm-IKWmSTSpaO4qX"]],
 "arco-c":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1KijOwGNoQDLT3TbS8gZ5vuW6dKfTraMd"]],
 "vct-905plus":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1jxlfZgjYlRIsvRGXpzVTDC49eFQ1Eu7C"]],
 "vct-915":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1hUnzU6vipkOZZf8p-Mc2aaMFIpCGhdrk"]],
 "neusoft":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/16bh60S7YFJ3ONCzHs31fZAapFzLq2d6Y"]],
 "turbottom":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1zY0AEb_SDanSq8KH7s4OVD8QZ3dhIS2s"]],
 "aohua-dev3112":[["cap","Capacitación","https://drive.google.com/drive/folders/13f1P3j-S9WuLKPor1F2Ml8DdHNQxcKIl"],["man","Manual","https://drive.google.com/drive/folders/196c1vTDa5gxdipvcXVyVlN3hJkychuQP"]],
 "aohua-or100":[["cap","Capacitación","https://drive.google.com/drive/folders/1x5B5dbalD2yKjzwRHrOOI2P1CUXdotUD"],["man","Manual","https://drive.google.com/drive/folders/1hJuLgfpTT2RQkiI_LZs_fGH_OfdDXcFs"],["st","Servicio técnico","https://drive.google.com/drive/folders/1m0_rh90SEMGjQzW73hAqKvPvliGdk7cN"]],
 "aohua-sondas":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1MnBghXgegSeS3Wa8enk6XLMLIRNm556S"]],
 "hugemed":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1iDwgL2qMRVoKyZmd80EBYHlpW-cJkgMl"]],
 "aohua-rigido":[["cap","Capacitación","https://drive.google.com/drive/folders/1PPEK5kzdYvrtGDe0iT83a-jQkGsXDoZR"],["man","Manual","https://drive.google.com/drive/folders/1JXqudGxN7Sw8TAqECYHYfkXs2iv6FQHh"],["st","Servicio técnico","https://drive.google.com/drive/folders/1UHyO9cNK5wL6j4IMB2bTUvCEs5RrPcDf"]],
 "aohua-mve9215":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1-ewMFSA4eM0bgEnTi1Icr4H7uV5I4CBD"]],
 "bmv-l70":[["cap","Capacitación","https://drive.google.com/drive/folders/16CMbsZIKVtU88F9pbk2Go4SrTDF34Q7P"],["man","Manual","https://drive.google.com/drive/folders/1YMuj-V_rfY8nNGZsLw6ZBVKTNBnb14V9"]],
 "bmv-s5plus":[["cap","Capacitación","https://drive.google.com/drive/folders/11jzSqkfuYYO4790bgbREtP5v7TunhubG"],["guide","Guía de uso rápido","https://drive.google.com/drive/folders/1RqczgEFnwXaiquDBW0wkRijd0hi2shVr"],["inst","Instalación","https://drive.google.com/drive/folders/1RwxcrhBZbxwgR8t7Gr5OuCJhLwJIC6MG"],["man","Manual","https://drive.google.com/drive/folders/1rwaxjWWLd_YPN24hTQdGFQlTjg7b9pcW"],["st","Servicio técnico general","https://drive.google.com/drive/folders/17zeOlwFzUAZIzz_Edtt_Av-0BkhgVG1T"]],
 "bmv-s7":[["cap","Capacitación","https://drive.google.com/drive/folders/1FU4otO_j98D_SKuh7fdo_pd6oD23FJDJ"],["inst","Instalación","https://drive.google.com/drive/folders/1HTFVxj23bsUY_sAaUB1S9DKq1x3CRkjs"],["man","Manual","https://drive.google.com/drive/folders/1ox_D02hy6qvjABD-prp13nwzpvigbFHN"]],
 "bmv-s9":[["cap","Capacitación","https://drive.google.com/drive/folders/14Qkypz3nEsvxNXm4WznE7fwiKcr1Agq7"],["inst","Instalación","https://drive.google.com/drive/folders/1-0mOTDg24pQk8vg9zuYkHXtzGyiD4zGV"],["man","Manual","https://drive.google.com/drive/folders/1dwkf2vdsEB46VXEfy1mZ72z4bFygG99T"]],
 "bmv-s10":[["cap","Capacitación","https://drive.google.com/drive/folders/1d6WjOHAod1rM0-ykP09ZppGunjRQhDbf"],["inst","Instalación","https://drive.google.com/drive/folders/1Z3JfkztlXRYRTweOWF2LvvO3Rf4t6465"],["man","Manual","https://drive.google.com/drive/folders/1AwJIs4es6hdIjFU_ZqI1vIRqdOzRrbiB"]],
 "chison-eco1":[["gen","Carpeta general","https://drive.google.com/drive/folders/16_xasCnip7KXUDsYX5IBBOV-JB3k4a2l"]],
 "chison-eco2":[["cap","Capacitación","https://drive.google.com/drive/folders/1oewyat3aqNDr29p4-NglQC3Ah7PZMNBs"],["inst","Instalación","https://drive.google.com/drive/folders/1Rxe583pcNY5GqW_SJPI15fN1cGo05V0o"],["man","Manual","https://drive.google.com/drive/folders/15UKqw10N1JhOesgOFHqCD4ZefIXlTn5x"],["gen","Generales","https://drive.google.com/drive/folders/1s1sE3WvGMzm-Gr6Ntyko03LFlkwFUsta"]],
 "chison-eco6":[["cap","Capacitación","https://drive.google.com/drive/folders/1kmYDJeJCF9e8hQYna4vhtZRuS6EsZEPY"],["man","Manual","https://drive.google.com/drive/folders/14sFZEhS99LVdTrq9DutwV3-sU9T0ARAE"],["key","Clave de activación","https://drive.google.com/drive/folders/1szIlYFV3kn-HROYqE9WCgF4EvM5oVvhs"]],
 "chison-sonoair":[["cap","Capacitación","https://drive.google.com/drive/folders/14ldplZFf6_3UzIYzJlCg7J3WZxBj7bD6"],["inst","Instalación","https://drive.google.com/drive/folders/1skMImDICOk4p3GY6VOSZHtyETNWktx9g"],["st","Servicio técnico","https://drive.google.com/drive/folders/1l3aiN-1ltsUKsd4dkh379HsVU2e2Fo4E"]],
 "chison-sonoeye":[["inst","Instalación","https://drive.google.com/drive/folders/10nW7ptSbX6-lar2lbKkwa4s86jeux4P8"]],
 "chison-max7vet":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1HyPrdHdJ9ynnVlluObnqAHuXTJK5slnJ"]],
 "dawei-s1":[["cap","Capacitación","https://drive.google.com/drive/folders/14mSPFkTCdfmImvIBKb_BpqBdlz4N4dFm"]],
 "dawei-slite":[["cap","Capacitación","https://drive.google.com/drive/folders/1_64Y9-0iUnxmOP7TUlFiA32PlFL8FJOc"],["man","Manual","https://drive.google.com/drive/folders/1qzBhwG99Unb-PF4XNlL3nr5XnMNUkHwS"]],
 "dawei-elite":[["cap","Capacitación","https://drive.google.com/drive/folders/1u0xNB9vL3kPGrYPZwDscw5GHujldgFLA"],["man","Manual","https://drive.google.com/drive/folders/1u0xNB9vL3kPGrYPZwDscw5GHujldgFLA"]],
 "dawei-y6":[["gen","Carpeta del Drive","https://drive.google.com/drive/folders/1kLf6ThroIqdGq4bCLMUv--Aw47pP53mC"]],
 "kaixin-rku10":[["cap","Capacitación","https://drive.google.com/drive/folders/1gD3trgOO6PiO2OKoxNUANG3zOBu05Ru5"],["man","Manual","https://drive.google.com/drive/folders/1i9do4zKANIJwCp7Cdd54zmh2Envzs1Dk"]],
 "kaixin-v1":[["cap","Capacitación","https://drive.google.com/drive/folders/1cbzyxFStcAgPxHhVBrfD1AJIhawqHX89"],["inst","Instalación","https://drive.google.com/drive/folders/1whPWimuoKrv7pz86AUac-bnFFa-0hkj7"],["man","Manual","https://drive.google.com/drive/folders/1PTWdCRxHmGmZMJeTElAmQq-2AKQJ9hb2"],["wifi","Condiciones de Wi-Fi","https://drive.google.com/drive/folders/13uG8BmR4wqiuYMw6laZlNz6RrxTxiRC3"]],
 "medisono":[["man","Manual","https://drive.google.com/drive/folders/1b3LAcJfzcNvzdnvyXxbeoZDT0ha9EPlq"]],
 "sonoscape":[["st","Servicio técnico SonoScape","https://drive.google.com/drive/folders/1A5NLlRma4jJxP6XEKm5n_rKx987mjNUI"]]};
/* Kit de instrumentación: común a todas las máquinas de anestesia RWD */
ITEMS.filter(i=>i.marca==="RWD"&&i.ic==="anest").forEach(i=>SDL[i.id]=[...(SDL[i.id]||[]),["kit","Kit de instrumentación (todas las RWD)","https://drive.google.com/drive/folders/1FvoVzs7MuNAcWQkoZnIs98O7ApNfzwfI"]]);
/* Carpetas comunes a todos los Chison */
ITEMS.filter(i=>i.marca==="Chison").forEach(i=>SDL[i.id]=[...(SDL[i.id]||[]),["key","Cambio de clave (todos los Chison)","https://drive.google.com/drive/folders/1jmbnLJs5gvJFpA9RBowVLB8U3muGDBj_"],["obs","Medidas obstétricas (todos los Chison)","https://drive.google.com/drive/folders/1pG5XLMg2irrjLADF6zsJuVg8idavlDaD"]]);
SDL["mars-1717v"]=SDL["mars-1417v"];
ITEMS.forEach(i=>{const v=SDL[i.id];if(v==="none")i.tec.sdNone=true;else if(v)i.tec.sd=v});
(()=>{const v=ITEMS.find(x=>x.id==="venu-1717xv");if(v)v.drive="https://drive.google.com/drive/folders/175i7l9t_k3YeX-m_WaL0RJ1ndA7J895L"})();

/* Especificaciones copiadas de la documentación del Drive (PDF bajados a fichas-drive/<id>.pdf).
   Solo lo que figura en el documento. Nombres de los datos: src/lib/fichaTecnica.js (así el comparador los alinea). */
const SPECS_DRIVE={
  "luna":{doc:"Luna1013XE User Manual, versión A2 (iRay, 2021)",specs:[
    ["Tecnología","Panel plano inalámbrico, TFT de silicio amorfo (a-Si)"],
    ["Centelleador","CsI"],
    ["Tamaño","10 × 13 in"],
    ["Área activa","331,8 × 252,8 mm"],
    ["Matriz / píxel","3318 × 2528 · 100 µm"],
    ["Resolución","4,3 lp/mm"],
    ["Conversión","16 bits"],
    ["Comunicación","Wi-Fi IEEE 802.11 a/b/g/n/ac (2,4 y 5 GHz); incluye cable Gigabit Ethernet"],
    ["Disparo","AED (automático) o por software"],
    ["Batería","Incluye 2 baterías de 4900 mAh (típ.); carga completa en 4 h"],
    ["Protección","IP67"],
    ["Peso","2 kg (sin batería)"],
    ["Software","iDetector (Windows); guarda en RAW, TIFF o DICOM"],
    ["Tiempo entre imágenes","3,5 s"],
    ["Rango de kV","40–150 kV"],
    ["Dimensiones","362,4 × 269,35 × 14,5 mm"],
    ["Uso previsto","Equinos (según el manual del fabricante)"],
  ]},
  "careray-cw750":{doc:"CareView 750Cw/750C Operation Manual, rev. A/3 (CareRay)",specs:[
    ["Tecnología","Panel plano, TFT de silicio amorfo (a-Si)"],
    ["Centelleador","CsI (yoduro de cesio)"],
    ["Tamaño","10 × 12 in (entra en la bandeja bucky estándar)"],
    ["Área activa","244 × 307 mm"],
    ["Matriz / píxel","2048 × 2560 · 120 µm"],
    ["Resolución","Mínimo 4,2 lp/mm"],
    ["Conversión","16 bits"],
    ["Comunicación","Wi-Fi IEEE 802.11 a/b/g/n (2,4 y 5 GHz) o cable Gigabit Ethernet con la fuente (power box)"],
    ["Disparo","F2AED: detección automática, sin conexión al generador; también sincronización por software o manual"],
    ["Batería","Li-polímero de 3260 mAh, intercambiable; cientos de disparos por carga. El cargador carga 3 baterías en 3,5 h"],
    ["Peso","2,3 kg"],
    ["Software","DROC (estación de trabajo)"],
    ["Dimensiones","282 × 333 × 15 mm"],
    ["Rango dinámico","~82 dB"],
  ]},
  "agfa-cr":{doc:"CR 10-X / CR 12-X / CR 15-X Service Manual, ed. 1 rev. 10 (Agfa, 2021)",specs:[
    ["Tecnología","Lector de placas CR de mesa"],
    ["Tamaño","CR 10-X y CR 12-X: chasis de 35 × 43 cm (24 × 30 cm con adaptador). CR 15-X: 35 × 43, 35 × 35, 24 × 30, 18 × 24 y 15 × 30 cm"],
    ["Matriz / píxel","Lectura a 100 µm (CR 12-X y CR 15-X: también 150 o 200 µm, a elección antes de leer)"],
    ["Conversión","16 bits"],
    ["Comunicación","Cable de red: directo a la estación NX o a la red local"],
    ["Peso","31 kg"],
    ["Software","Estación de trabajo NX de Agfa"],
    ["Tiempo por placa","CR 10-X: 106 s a 100 µm. CR 12-X y CR 15-X: 90 s a 100 µm, 72 s a 150 µm, 60 s a 200 µm"],
    ["Placas","De fósforo en polvo (PIP); el CR 15-X también acepta placas de agujas (NIP)"],
    ["Medidas de la base","42 × 32 cm (ancho × profundidad); va sobre una mesa"],
    ["Alimentación eléctrica","Fuente externa de 24 V (incluida)"],
    ["Uso previsto","Radiografía general, incluidas veterinarias y estudios de miembro o columna completa. No sirve para mamografía"],
  ]},
};
for(const i of ITEMS){
  const d=SPECS_DRIVE[i.id];
  if(!d) continue;
  i.com.specs=d.specs;
  i.src.push([d.doc+" (Drive de Medify)",""]);
}

export { GUIA_URL, IC, ITEMS, NOTION_DB, NP, FAQ, GRP, SDL };
