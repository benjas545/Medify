# Catálogo Medify

Catálogo web interno de **equipamiento veterinario** de Medify. Reúne en un solo lugar lo que necesitan:

- **Comercial** (objetivo: cerrar ventas): guía "Para vender" por equipo, especificaciones y documentos.
- **Servicio técnico** (objetivo: resolver problemas rápido): carpetas del Drive (instalación, capacitación, manual, etc.) y el registro de problemas resueltos del Notion.

Es una app web hecha con **React + Vite**. El resultado del build es un sitio **estático** (HTML, CSS y JS) que se publica en Vercel. La única parte con servidor es una función de Vercel que guarda en el Notion lo que el equipo agrega o edita desde la página (ver "Editar la ficha desde la página").

> Proyecto armado durante la pasantía en Medify. Pensado para **computadora de escritorio**, con una versión adaptada para **celular y tablet** (debajo de 900 px de ancho): menú ☰ con las secciones y el índice, contenido en una columna y botones de edición siempre visibles en pantallas táctiles.

---

## Índice

1. [Estado actual](#1-estado-actual)
2. [Funcionalidades](#2-funcionalidades)
3. [Estructura de archivos](#3-estructura-de-archivos)
4. [Cómo funciona por dentro](#4-cómo-funciona-por-dentro)
5. [Cómo agregar o editar contenido](#5-cómo-agregar-o-editar-contenido)
6. [Reglas de contenido y seguridad](#6-reglas-de-contenido-y-seguridad)
7. [Fuentes de datos](#7-fuentes-de-datos)
8. [Ver el sitio en tu computadora](#8-ver-el-sitio-en-tu-computadora)
9. [Subir a GitHub](#9-subir-a-github)
10. [Publicar en Vercel](#10-publicar-en-vercel)
11. [Trabajar con Claude Code](#11-trabajar-con-claude-code)
12. [Diseño e identidad visual](#12-diseño-e-identidad-visual)
13. [Pendientes y datos a confirmar](#13-pendientes-y-datos-a-confirmar)
14. [Historial de decisiones](#14-historial-de-decisiones)
15. [Apéndice: inventario completo](#15-apéndice-inventario-completo)

---

## 1. Estado actual

| | |
|---|---|
| Líneas de producto | 9: Traumatología · Diagnóstico por imágenes · Soporte y monitoreo · Cirugía y rehabilitación · Mobiliario e iluminación · Odontología · Laboratorio clínico · Oftalmología · Productos discontinuados |
| Tipos de equipo | 35 con modelos cargados (cada uno es una subpágina dentro de su línea) |
| Fichas de modelos | 133, todas "Ficha básica" (Drive + Notion; 36 todavía sin carpetas del Drive). Mars 1417V, Mars 1717V-VSI y Venu 1717XV tienen además pitch, especificaciones y diferenciales tomados de fuentes públicas (MedicalExpo, registros 510(k) de la FDA), sin confirmar todavía con documentación de Medify |
| Marcas | 34 (más fichas con "Marca a confirmar") |
| Consultas del Notion cargadas | 78 (sin contraseñas) |
| Modelos marcados "Sin info en el Drive" | 4 (Carestream DirectView CR, Carestream Vita Flex, DSJ Rodante RX, Enmind V7) |
| Guías "Para vender" | 38 (una por tipo de equipo, más variantes para digitalizadores CR y bisturí general) |
| Archivos de venta | 2 en el catálogo (pitch del Venu 1717XV y pitch de digitalizadores); el resto se carga desde la página |

El detalle modelo por modelo está en el [apéndice](#15-apéndice-inventario-completo).

---

## 2. Funcionalidades

### Navegación
- **Inicio** con dos pestañas: "Elegí la línea de producto" (tarjetas de las 5 líneas) y "Todos los equipos" (tabla con todas las fichas, filtro por línea y buscador).
- **Línea → tipo de equipo → modelo.** Cada línea muestra sus tipos de equipo como tarjetas (subpáginas); cada tipo lista sus modelos con filtro por marca.
- **Barra de navegación de cada página:** botón grande "Volver a …" que dice adónde vuelve, y a la derecha la ruta (Inicio / Línea / Tipo / Modelo), donde cada parte se puede tocar.
- **Orden de los modelos** dentro de cada tipo: primero los de la lista `PRIMEROS` (`src/lib/catalogo.js`; hoy: Mars 1417V, Mars 1717V-VSI y Venu 1717XV), después el resto por marca y modelo. Es el mismo orden en la lista, en el índice lateral y en "Modelo anterior / siguiente".
- **Modelo anterior / siguiente** al pie de cada ficha ("7 de 19 en Ecógrafos"). Mantiene la pestaña abierta.
- **Índice lateral fijo** en todas las páginas: líneas, tipos de equipo y modelos, con flechitas para abrir y cerrar sin cambiar de página, el modelo actual resaltado y un buscador propio de modelos y marcas.

### Selector de área (Comercial / Servicio técnico)
- Barra debajo del encabezado. Cambiar de área no saca de la pantalla: en la ficha de un equipo se pasa a la vista de la otra área del mismo equipo (desde la primera pestaña); en una línea o tipo de equipo, se queda ahí.
- **Comercial**, pestañas de cada ficha:
  1. **Para vender** — la conversación con el cliente, tipo *battlecard*: "En pocas palabras" (y para quién es ideal), **"Pitch y material de venta"** (audios, PDF, videos o imágenes guardados en el catálogo: se escuchan ahí mismo y se descargan para mandarlos), 1) preguntas para entender la necesidad, 2) qué destacar, 3) "Si el cliente dice o pregunta…" (objeciones de la guía + preguntas propias del modelo), qué confirmar antes de cerrar (con los accesorios para sumar a la propuesta), respaldo de Medify y el material que cargó el equipo. Un link lleva a los datos técnicos de Especificaciones.
  2. **Especificaciones** — los datos técnicos: especificaciones del modelo (las de la ficha + las que cargó el equipo, en el orden de la lista del tipo de equipo), "Datos que suele pedir el cliente" (respuestas del Notion: compatibilidades, capacidades) y botones a manual, datasheet o carpeta del proveedor.
  3. **Documentos** — las carpetas del Drive que se pueden abrir o mandar (sin las tarjetas grises de carpetas que faltan, que solo ve Servicio técnico).
  4. **Marketing** — galería de fotos y videos del equipo (redes, publicaciones, presentaciones). Fotos y videos cortos se suben como archivo (hasta 4 MB; las fotos más pesadas se achican solas en el navegador antes de subirse). Los videos largos van como link: los de **YouTube** y los archivos del **Drive** se reproducen ahí mismo (los del Drive, solo con una cuenta que tenga acceso); otros links, con un botón.
  5. **Procesos** — flujos de bloques de Comercial (ver abajo).
- **Servicio técnico**, pestañas de cada ficha:
  1. **Servicio técnico** — tarjetas con las carpetas del Drive (Instalación, Capacitación, Manual, Guía de mantenimiento, Troubleshooting, Datasheet, Software, etc.). Las carpetas estándar que faltan aparecen en gris con "Sin información" (salvo que el equipo tenga una carpeta general o de servicio técnico).
  2. **Problemas** — consultas del Notion con el patrón del Notion (consulta → solución paso a paso), filtro propio, comandos con botón **Copiar**, avisos de captura o video y link "Abrir en Notion". Todas aparecen cerradas; si se llega desde el buscador, se abre solo la consulta encontrada.
  3. **Procesos** — flujos de bloques de Servicio técnico (ver abajo).

### Buscador
- Busca en marca, modelo, tipo, características, especificaciones, consultas del Notion, carpetas y textos comerciales.
- Sinónimos (por ejemplo wifi / wi-fi, exportar / guardar), tolerancia a errores de tipeo (palabras de 6 letras o más con la misma inicial) y palabras vacías ignoradas.
- Cada resultado muestra dónde se encontró ("Encontrado en Problemas: …") y abre la ficha en la pestaña y el área correctas, priorizando el área elegida.

### Comparar modelos
- Se eligen **de 2 a 4 modelos** (de cualquier tipo de equipo) con la casilla **"Comparar"** de las tarjetas, la columna "Comparar" de "Todos los equipos", el botón **"+ Comparar"** de la ficha o el selector **"Sumar un modelo"** de la propia pantalla de comparación (que ofrece primero los del mismo tipo). En los tipos de equipo con 2 a 4 modelos hay un botón **"Comparar los N modelos"**.
- Mientras hay modelos elegidos, una **bandeja abajo** los muestra con "Comparar ahora" y "Vaciar". La selección se recuerda en el navegador (`medify-comparar`).
- **Qué comparar:** Todo, o una sola sección: **Documentos del Drive** (una fila por tipo de carpeta: instalación, capacitación, manual… con el link para abrirla, "No hay", "Pendiente" si todavía no se cargaron los links, o "Sin info en el Drive"), **Problemas del Notion** (cuántos y cuáles; cada uno abre la ficha de Servicio técnico con esa consulta desplegada), **Especificaciones y datos** (cuántos datos tiene cada modelo y una fila por dato, emparejando por nombre: "Área activa" del Mars 1417V con "Área activa" del Mars 1717V, y los datos que suele pedir el cliente) y **Para vender** (en pocas palabras, qué destacar, antes de cerrar, accesorios y material de venta). El orden de las secciones sigue al área: Comercial empieza por Para vender y Servicio técnico por el Drive.
- Muestra lo mismo que la ficha, incluido lo que el equipo agregó o editó desde la página (y las carpetas o problemas que cargó).
- **"Mostrar solo diferencias"** oculta las filas iguales; las que cambian entre modelos se marcan con un punto naranja.
- Pensado para lo que hay cargado hoy: la mayoría de las fichas tiene carpetas del Drive y problemas del Notion, pocas tienen especificaciones. Cuando no hay especificaciones, la fila lo dice y remite al manual del Drive.

### Glosario
- Términos técnicos explicados en palabras simples. En las fichas aparecen subrayados con puntos y se pueden tocar.
- Se pueden **agregar términos** desde la página del glosario (se guardan en el navegador de cada usuario, clave `medify-glosario`) y exportarlos para sumarlos al código.

### Editar la ficha desde la página
- Cada sección tiene un botón **"+ Agregar"** al pie, y cada ítem tiene **✎** (editar) y **✕** (sacar), que aparecen al pasar el mouse.
- **Oficina** (tercer botón al lado de Comercial y Servicio técnico; pantalla `src/views/Oficina.jsx`): los equipos que están en la oficina, armada según el proceso de Posventa **"Ingreso de equipos a oficina"**. Cada unidad tiene equipo (de la lista del catálogo), **SN**, y opcionales: **ingreso** (n° de importación, agrupa las unidades de una carga), **encargado** de la verificación, SN del **transductor** y de la **batería**, **código del checklist** (ej. KRKU10), observaciones y las **tareas del checklist** para tildar (al cargar una unidad vienen los pasos 4.1 a 4.3 del documento). Estados: **Por verificar** → **No conformidad** (falta algo u observación: se avisa a Posventa para la NC) / **Reparar** / **Esperando repuesto** → **Verificado** (checklist completo y caja cerrada) → **En depósito o entregado** (pasa al historial). Como dice el documento, si falta alguna casilla el ingreso está incompleto: no deja pasar a Verificado ni a En depósito con tareas sin tildar. **El estado es lo primero de la tarjeta**: una franja de color (turquesa Por verificar, rojo No conformidad y Reparar, naranja Esperando repuesto, verde Verificado) con el selector para cambiarlo de un toque, sin abrir el formulario, y "desde el dd/mm". Debajo, **Seguimiento**: lo que se hizo o falta ("Se pidió la placa al fabricante"), con fecha y quién; cada cambio de estado se anota solo ("Pasó a Reparar"). Se ven las 3 últimas novedades ("Ver todo"). Cuando el checklist está completo se resume en "✓ Checklist completo". Al elegir un ingreso arriba se ve su resumen (unidades, verificadas, NC) con **"Copiar mail de cierre"**: asunto "Ingreso [n°] – Marca", destinatarios, cantidades por modelo con sus SN y observaciones (punto 6 del documento). El editor tilda y cambia el estado desde la tarjeta (se guarda al instante); ✎ corrige el resto y ✕ es solo para lo cargado por error. El nombre del equipo abre su ficha en Servicio técnico, y esa ficha avisa "Hay N unidades en la oficina" con link de vuelta. En el Notion es la sección "Equipos en la oficina": Título = SN y Texto = "Estado: …", los datos ("Ingreso: 123AR"…), "Observaciones: …", las tareas ("[x] hecha", "[ ] pendiente") y "Seguimiento:" con una novedad por línea ("14/12/2026 (Ana): Pasó a Reparar"; si el texto pasa el límite del Notion se borran las más viejas); formato en `src/lib/oficina.js`.
- **Procesos** (Comercial y Servicio técnico, cada área los suyos): cada proceso tiene nombre, tipo — **Ingreso (in)**, **Egreso (out)** u Otro — y bloques en orden, cada uno con título y una breve explicación. Se ven como bloques numerados unidos por flechas (en fila en la computadora, en columna en el celular), agrupados por tipo. El editor los arma con "+ Agregar proceso" (sumar, subir, bajar y sacar bloques) y los corrige con ✎. Se cargan **solo para el modelo, para todo el tipo de equipo o para todos los equipos**: lo general se carga una vez y aparece en todas las fichas. En el Notion, Texto queda legible: "Tipo: Ingreso" y un bloque por línea ("1. Recepción: se registra el número de serie"); el formato está en `src/lib/procesos.js`.
  - **Capturas por paso**: en el formulario, cada bloque tiene "📷 Agregar captura" (o se pega una imagen con Ctrl+V sobre el bloque). La captura se sube al momento como una fila de la sección "Fotos de procesos" (sin Área: sirve a las dos) y el bloque la nombra al final de su línea con `[foto:<id de la fila>]`. Un mismo id puede usarse en los procesos de las dos áreas. Esas filas no se ven solas en ninguna pestaña: no borrarlas si un proceso las usa.
  - **▶ Paso a paso**: cada proceso se abre a pantalla completa, un bloque por vez con su captura en grande (flechas del teclado o botones, Esc para cerrar). Tocar la captura chica de un bloque abre el paso a paso en ese bloque.
- Secciones de **Para vender**: En pocas palabras (solo editar), Pitch y material de venta (links o archivos), Preguntá para entender la necesidad, Qué destacar, Si el cliente dice o pregunta, Antes de cerrar y Accesorios. **Especificaciones**: un dato por fila (nombre + valor), con el botón **"Completar especificaciones"** (ver más abajo). **Marketing**: fotos, videos o links. **Procesos** comerciales. En **Servicio técnico**: carpetas del Drive (links o archivos), Problemas y Procesos.
- Al agregar, editar o sacar un texto de la guía se elige el alcance: **solo este modelo** o **todos los modelos del tipo** (por ejemplo, todos los digitalizadores). Lo de un modelo tiene prioridad sobre lo de todo el tipo.
- **Agregar** suma un ítem nuevo. **Editar o sacar un texto de la guía** no cambia el código: guarda en el Notion "este texto se reemplaza por este otro" (o "se oculta"). **Editar o sacar algo que agregó el equipo** modifica directamente esa fila del Notion (sacar = Estado "Rechazado").
- Lo agregado se marca con "· Nombre" y lo editado con "editado · Nombre", para distinguirlo del contenido base.
- Los **archivos** (audio, PDF, imagen o video corto, hasta 4 MB) quedan adjuntos en la columna **Archivo** de la base del Notion. Los audios y videos se reproducen en la ficha; los PDF e imágenes se abren con un botón. El límite lo pone Vercel; los videos largos van como link del Drive. Los links a archivos del Notion duran 1 hora: si un audio deja de reproducirse en una pestaña abierta hace mucho, alcanza con recargar.
- Todo se guarda en la base del Notion **"Material del catálogo - Medify"** (columnas Sección, Acción, Original, Equipo) ya **Publicado**, sin revisión: quien lo hace lo ve al instante y el resto del equipo en menos de un minuto. Para deshacer cualquier cosa desde el Notion: pasar el Estado a **Rechazado** o borrar la fila.
- La función rechaza textos con contraseñas o montos de dinero, links que no empiecen con `https://`, archivos de más de 4 MB o de formatos no permitidos y envíos de robots.
- **Quién puede editar:** con el ingreso con usuario activado (ver "Ingreso con usuario y contraseña" y 10.2), solo el usuario **editor**; el usuario de **solo lectura** ve todo, pero sin botones, y la función rechaza sus envíos aunque los intente por fuera de la página. Sin el ingreso activado vale el sistema anterior: si hay clave configurada (`MATERIAL_CLAVE`), los botones solo aparecen en los navegadores que abrieron el **link privado para editar** (`…/#equipo=<clave>`, ver 10.1).
- No se editan desde la página: las carpetas del Drive y las consultas del Notion que ya estaban (se cambian en el código o en el Notion de FAQs), "Ideal para" y "Respaldo de Medify". Lo que se agrega o edita desde la página tampoco entra en el buscador.
- Si la función no está configurada (sección 10.1), la ficha se ve igual que antes y no aparecen los botones.
- **"Completar especificaciones"** (pestaña Especificaciones, solo el editor): un formulario con todos los datos de la lista de su tipo de equipo (`src/lib/fichaTecnica.js`: por ejemplo, para digitalizadores Tecnología, Centelleador, Tamaño, Área activa, Matriz / píxel, Resolución…), con el valor actual y los botones a la documentación del Drive. Se copian los valores del datasheet o el manual y se guarda todo junto: solo se envía lo que cambió (dato nuevo = Agregar; dato de la ficha = Editar; dato que cargó el equipo = se modifica esa fila). Un campo vacío no cambia nada; para sacar un dato, ✕ en la tabla. Usar siempre los nombres de la lista hace que el comparador ponga los datos de todos los modelos en la misma fila. "+ Agregar otro dato" suma uno que no esté en la lista.

### Ingreso con usuario y contraseña
- Todo el sitio pide usuario y contraseña (también las fichas, los archivos de `public/media/` y la función del Notion). Sin sesión, cualquier dirección muestra la página **Ingresar**.
- Hay dos usuarios: **editor** (ve todo y puede agregar, editar y sacar) y **solo lectura** (ve todo, sin botones de edición). Los nombres y contraseñas se cargan en Vercel (sección 10.2): no hay una base de datos de usuarios, porque para dos usuarios no hace falta.
- El encabezado muestra quién entró y el botón **Salir** (en celular, dentro del menú ☰). La sesión dura 30 días por navegador; después vuelve a pedir el ingreso.
- Cambiar una contraseña en Vercel (y volver a publicar) cierra todas las sesiones abiertas: sirve si una contraseña se pasó a quien no corresponde.
- Quedan libres solo `/favicon.svg`, `/robots.txt` y `/api/sesion` (el que hace el ingreso). Si un intento de ingreso falla, la respuesta tarda un poco a propósito, para frenar a quien pruebe contraseñas al azar.

### Modo oscuro
- Interruptor "Modo oscuro" en el encabezado. Se recuerda por navegador (clave `localStorage` `medify-tema`).

### Marcas de estado
- **Ficha básica** — ficha con carpetas del Drive y consultas del Notion; la parte comercial usa la guía general del tipo de equipo.
- **Sin info en el Drive** (naranja) — el modelo no tiene carpetas cargadas.

---

## 3. Estructura de archivos

```
MedifyWeb/
├── index.html                  Página base: carga las tipografías, aplica el modo oscuro guardado y monta la app
├── src/
│   ├── main.jsx                Punto de entrada (monta <App/> dentro de <AppProvider/>)
│   ├── App.jsx                 Estructura de la página y elección de la vista actual
│   ├── store.jsx               Estado compartido: navegación, comparador, recientes, glosario, avisos
│   ├── data/
│   │   ├── datos.js            CONTENIDO: íconos, fichas, consultas del Notion, carpetas del Drive, tipos de equipo
│   │   └── ventas.js           Guías "Para vender" (SALES) y consultas útiles para el cliente (COMF)
│   ├── lib/
│   │   ├── catalogo.js         Líneas (CATS), tipo → línea (CAT_OF), estados, orden y utilidades
│   │   ├── buscador.js         Buscador: sinónimos, errores de tipeo e índice de texto por ficha
│   │   ├── bases.js            Contenido base de cada sección editable (lo comparten la ficha y el comparador)
│   │   ├── carpetas.js         Tipos de carpeta del Drive: orden y nombre corto
│   │   ├── fichaTecnica.js     Lista de datos técnicos por tipo de equipo (solo los nombres, para el formulario y el comparador)
│   │   └── glosario.js         Glosario base y términos guardados en el navegador
│   ├── components/             Piezas reutilizables: encabezado, índice lateral, tarjeta de modelo, glosario…
│   ├── views/                  Una vista por pantalla: Home, Category, Item, Compare (comparador), Glossary, Oficina
│   │   └── tabs/               Pestañas de la ficha: Para vender, Especificaciones, Drive, Problemas, Marketing, Procesos
│   └── styles/estilos.css      Todos los estilos; modo oscuro al final (html[data-theme="dark"])
├── public/                     Se copia tal cual al sitio: favicon.svg, robots.txt y media/ (archivos de venta)
├── middleware.js               Se ejecuta en Vercel antes de cada pedido: sin sesión muestra la página Ingresar
├── api/
│   ├── material.js             Función de Vercel: lee y guarda el material del equipo en el Notion
│   ├── sesion.js               Función de Vercel: entrar (POST), ver quién entró (GET) y salir (DELETE)
│   ├── _sesion.js              Usuarios, cookie de sesión firmada y página Ingresar (lo usan middleware.js y las funciones)
│   └── _reglas.js              Reglas de contenido (sin contraseñas ni montos), compartidas con npm run check
├── scripts/check-content.js    Revisa que no haya contraseñas ni precios (npm run check)
├── .env.example                Variables de entorno de la función (copiar como .env.local para probar)
├── vercel.json                 Configuración de Vercel (build, encabezados de seguridad, no indexar)
├── eslint.config.js            Reglas de ESLint (npm run lint)
├── vite.config.js              Configuración de Vite
├── CLAUDE.md                   Instrucciones para Claude Code
└── README.md                   Este documento
```

**Flujo de datos:** `datos.js` y `ventas.js` son módulos con el contenido. `lib/catalogo.js` les asigna la línea a las fichas y `lib/buscador.js` arma el índice de búsqueda una sola vez al cargar. Las vistas leen el estado con `useApp()` (de `store.jsx`) y navegan con `go({...})` u `openItem(id, pestaña, área)`.

---

## 4. Cómo funciona por dentro

### 4.1 Líneas y tipos de equipo
- `CATS` (`src/lib/catalogo.js`): las 5 líneas → nombre, color (`var(--c-…)`), descripción e ícono.
- `GRP` (`src/data/datos.js`): los tipos de equipo, en el orden en que se muestran.
- `CAT_OF` (`src/lib/catalogo.js`): a qué línea pertenece cada tipo.

| Línea (`CATS`) | Tipos (`GRP` → clave) |
|---|---|
| `tra` Traumatología | Motores `motor` · Set PRCL `prcl` · Set TPLO `tplo` · Instrumental general `instr` |
| `img` Diagnóstico por imágenes | Digitalizadores `detector` · Rayos X `xray` · Arcos en C `carm` · Tomógrafos `ct` · Ecógrafos `eco` · Endoscopía `endo` · Pistolas de inseminación `insem` |
| `sop` Soporte y monitoreo | Monitores multiparamétricos `monitor` · Máquinas de anestesia `anest` · Capnógrafos `capno` · Bombas de infusión `bomba` · Concentradores de oxígeno `o2` · Máscaras `mask` · Electrocardiógrafos `ecg` |
| `cir` Cirugía y rehabilitación | Bisturíes `usurg` · Láser de CO₂ `co2` · Colchones térmicos `warm` · Terapia láser `laser` · Autoclaves `autoclave` |
| `mob` Mobiliario e iluminación | Jaulas de internación `cage` · Mesas `mesa` · Lámparas cialíticas `lamp` |
| `odo` Odontología | Unidades dentales `dental` · Radiología dental `dentrx` · Cavitadores dentales `cav` |
| `lab` Laboratorio clínico | Agitadores `agit` · Analizadores de gases `gas` · Analizadores hematológicos `hema` · Centrífugas `centri` · Microscopios `micro` |
| `oft` Oftalmología | Tonómetros `tono` |
| `disc` Productos discontinuados | Por ahora sin equipos. Un modelo pasa a esta línea con `disc:true` y conserva su tipo. |

### 4.2 Fichas (`ITEMS`, datos.js)
Cada modelo es un objeto:

```js
{
  id: "bmv-s5plus",            // único, en minúsculas; se usa en SDL
  line: "eq",                  // "eq" equipos · "tra" traumatología
  st: "tec",                   // "real" datos comerciales · "tec" ficha básica · "ej" ejemplo
  equipo: "Ecógrafo",          // tipo, en texto
  marca: "BMV", modelo: "S5 Plus",
  ic: "eco",                   // clave del tipo de equipo (GRP) → define línea, ícono y guía de venta
  chips: [],                   // características cortas (se muestran en la tarjeta y la ficha)
  nk: {marca:"BMV", m:["s5"]}, // qué consultas del Notion le corresponden
  com: { pitch, specs:[[k,v]], para, dif:[], req:[], acc:[], faq:[[q,a]], docs:[] },  // datos comerciales propios
  tec: { sd:[...], sdNone, prob:[...], ... },  // sd y prob se completan solos (ver abajo)
  drive: "url"                 // opcional: botón "Carpeta en el Drive" en el encabezado de la ficha
}
```

Las fichas básicas se crean con `TEC_ONLY(id, marca, modelo, equipo, chips, nk)` y luego se les asigna `ic`. Hay atajos por línea: `RX`, `ECO`, `ENDO`, `SOP`, `MOB`, `ODO`, `G2`.

### 4.3 Consultas del Notion (`FAQ`, datos.js)

```js
{ grp:"eco",                  // tipo de equipo (si falta: "detector")
  marca:"CHISON",             // tal cual el campo Marca del Notion ("Todos" = todos los equipos del tipo)
  modelo:"ECO2,ECO6",         // tal cual el campo Modelo ("todos" = todos los de la marca)
  t:"Título de la consulta",
  s:["Paso 1","Paso 2"],      // solución; vacío si está solo en captura o video
  url:NP("<id de la página>"),
  img:true, vid:true,         // la solución tiene capturas o video en Notion
  pass:true,                  // requiere una credencial: NO se copia, se avisa que está en Notion
  link:["Texto","url"],       // link extra (archivo o video del Drive)
  code:"comandos"             // bloque con botón Copiar
}
```

**Asignación automática:** al cargar, cada ficha recibe en `tec.prob` las consultas con el mismo `grp` que su `ic`, cuya `marca` coincide con `nk.marca` y cuyo `modelo` es "todos" o contiene alguno de los textos de `nk.m`. Las de marca "Todos" se suman a todos los modelos del tipo. Cada consulta muestra a qué modelos aplica ("Todos los Chison", "Chison ECO2 y ECO6"…).

### 4.4 Carpetas del Drive (`SDL`, datos.js)

```js
"bmv-s5plus": [["cap","Capacitación","url"], ["inst","Instalación","url"], ...],
"dsj-rodante-rx": "none"     // sin información → etiqueta naranja
```

| Tipo | Se muestra como | | Tipo | Se muestra como |
|---|---|---|---|---|
| `inst` | Instalación | | `med` | Medidas |
| `cap` | Capacitación | | `sw` | Software |
| `man` | Manual | | `wifi` | Condiciones de Wi-Fi |
| `guide` | Guía de uso rápido | | `key` | Clave / activación |
| `ds` | Datasheet | | `obs` | Medidas obstétricas |
| `mant` | Guía de mantenimiento | | `kit` | Kit de instrumentación |
| `trb` | Troubleshooting / bugs | | `gen` | Carpeta general |
| `st` | Servicio técnico | | `cal` | Calibración |

El nombre visible es el segundo elemento (se puede personalizar, por ejemplo "Instalación (2)"). Las carpetas comunes a una marca se agregan con un `ITEMS.filter(...).forEach(...)` (hoy: Chison → cambio de clave y medidas obstétricas; máquinas de anestesia RWD → kit de instrumentación).

### 4.5 Guía "Para vender" (`SALES`, ventas.js)
La estructura sigue el formato de *battlecard* y metodologías de venta reconocidas (SPIN Selling, FAB, manejo de objeciones, MEDDIC). El detalle, con fuentes y lo que falta validar, está en [docs/fundamentos-para-vender.md](docs/fundamentos-para-vender.md).

Una entrada por tipo de equipo: `p` (presentación), `d` (preguntas de descubrimiento), `v` (qué destacar: solo beneficios para el cliente, no avisos internos), `o` (objeciones `[dice, cómo responder]`), `r` (qué confirmar antes de cerrar). Los datos propios del modelo (`com.pitch`, `com.para`, `com.dif`, `com.req`) se muestran **antes** que los generales; `com.faq` se suma a "Si el cliente dice o pregunta…" y `com.acc` aparece como "Accesorios para sumar a la propuesta". `COMF` lista los ids de páginas del Notion que sirven para responderle al cliente (specs, compatibilidades); esas aparecen en Especificaciones › "Datos que suele pedir el cliente".

### 4.6 Estado y almacenamiento
- Estado de la vista en memoria, en `src/store.jsx` (`S`: área, vista, línea, tipo, ficha, pestaña, filtros; además vistos recientemente).
- `localStorage` (por navegador): `medify-tema` (modo oscuro) `medify-glosario` (términos agregados), `medify-nombre` (para no escribirlo en cada envío), `medify-comparar` (modelos elegidos para comparar) y `medify-clave` (la guarda el link privado para editar; solo se usa si el ingreso con usuario no está activado).
- Cookie `medify_sesion` (la pone el ingreso con usuario): dice quién entró y con qué rol, firmada por el servidor para que no se pueda falsificar. No se puede leer desde la página (HttpOnly) y dura 30 días.
- El material cargado desde la página se guarda en el Notion, no en el navegador (sección 10.1).

---

## 5. Cómo agregar o editar contenido

> Todo se hace en `src/data/datos.js` (y `src/data/ventas.js` para lo comercial). Con `npm run dev` abierto, el navegador se actualiza solo al guardar; revisá que no haya errores en la consola.

**Agregar un modelo**
1. En el `ITEMS.push(...)` de su línea, sumar `ECO("bmv-s12","eco","BMV","S12","Ecógrafo",{marca:"BMV",m:["s12"]})` (o el atajo que corresponda).
2. En `SDL`, sumar sus carpetas: `"bmv-s12":[["cap","Capacitación","https://drive.google.com/drive/folders/…"]]`.
3. Si no hay nada en el Drive: `"bmv-s12":"none"`.

**Agregar un archivo de venta** (pitch en audio .ogg, folleto PDF, video corto, imagen)
1. Guardar el archivo en `public/media/<id de la ficha>/` (por ejemplo `public/media/mars-1417v/pitch.ogg`). Para algo que sirve a todos los modelos de un tipo: `public/media/tipo-<tipo>/`. Nombres en minúsculas, sin espacios ni tildes.
2. Listarlo en `MEDIA` (`src/data/ventas.js`): `"mars-1417v": [{ titulo: "Pitch de 1 minuto", archivo: "/media/mars-1417v/pitch.ogg", nota: "Para mandar por WhatsApp" }]`, o con la clave `"tipo:eco"` para todos los ecógrafos.
3. Aparece en "Para vender" › "Pitch y material de venta", con reproductor y botón Descargar. El tipo (audio, video, PDF, imagen) sale de la extensión.

Tamaño: hasta unos 20 MB por archivo; los videos largos conviene dejarlos en el Drive. Lo que está en `public/` lo puede abrir cualquiera que tenga el link exacto (el Drive, en cambio, pide cuenta de Medify): no subir nada confidencial. Los audios .ogg se reproducen en Chrome, Edge y Firefox; si algún navegador no los reproduce, igual se pueden descargar.

**Agregar una consulta del Notion**
1. Copiar el título y la solución (sin contraseñas, ver sección 6).
2. Sumarla a un `FAQ.push(...)` con el `grp`, la `marca` y el `modelo` tal cual figuran en Notion, y `url:NP("<id>")` (el id son los 32 caracteres del final del link de la página).
3. Si sirve para el cliente, agregar el id a `COMF` en `ventas.js`.

**Cargar especificaciones en bloque desde el Drive** (sin dar acceso al Drive)
1. Abrir `fichas-drive/LEEME.html` (está en esta computadora; la carpeta no se sube a GitHub): lista cada modelo con el link a su manual o datasheet en el Drive y el nombre de archivo sugerido (`<id de la ficha>.pdf`).
2. Bajar los PDF a `fichas-drive/` con ese nombre.
3. Pedirle a Claude Code que los lea y cargue los datos en `com.specs` de `datos.js`, usando los nombres de `src/lib/fichaTecnica.js` y solo lo que figure en el documento (regla 3).
Para corregir o completar uno suelto, más rápido: "Completar especificaciones" en la página.

**Cargar datos comerciales de un modelo**: completar `com` (`pitch`, `specs`, `para`, `dif`, `req`, `acc`, `faq`) con datos que tengan fuente (documentación de Medify o del fabricante) y citarla en `src`. Ver como ejemplo `venu-1717xv`. La etiqueta sigue siendo "Ficha básica" (el estado `"real"` quedó en el código, pero no se usa).

**Nuevo tipo de equipo**: clave y nombre en `GRP`; línea en `CAT_OF` (`src/lib/catalogo.js`); ícono SVG en `IC` (viewBox 40×40, `stroke="currentColor"`); guía en `SALES`.

**Nueva línea**: entrada en `CATS` y en `ORDER_COM` / `ORDER_TEC` (`src/lib/catalogo.js`) y en `LINE_POS` (`src/views/Home.jsx`); variable `--c-<línea>` en `src/styles/estilos.css` (bloque claro y `html[data-theme="dark"]`).

---

## 6. Reglas de contenido y seguridad

- **Nunca publicar contraseñas.** Hay páginas del Notion que se excluyeron completas (contraseñas de Wi-Fi del Mars 1417X, de acceso de Pixxgen y Edan X10, de mantenimiento de Edan y BMV, de Admin del RWD R420) y consultas que se cargaron **sin** la contraseña, con el aviso "Requiere la credencial de servicio: está en la página de Notion" (`pass:true`): Pixxgen modo equino, Carestream rodillos, BMV cambio de transductor, Chison SonoAir control de cuentas, Enmind V3 error de sistema 2, Aohua OR100 firmware.
- **No mencionar precios ni listas de precios.**
- **No inventar especificaciones.** Los datos de cada modelo salen del Notion, del Drive o de Medify. La guía de venta es general por tipo de equipo y, donde algo depende del modelo, remite al manual.
- **Los links no dan acceso por sí solos:** las carpetas del Drive y las páginas del Notion siguen pidiendo una cuenta de Medify con permiso. Aun así, el sitio lista nombres de equipos y links internos, así que conviene publicarlo con acceso restringido (ver sección 10).
- El sitio pide a los buscadores **no indexarlo** (`<meta name="robots">`, `robots.txt` y encabezado `X-Robots-Tag` en `vercel.json`).
- Repositorio de GitHub **privado**.

---

## 7. Fuentes de datos

| Fuente | Qué aporta | Dónde |
|---|---|---|
| **Notion** — base "FAQs Técnicos - Medify" | Problemas y consultas resueltas por equipo (Categoría, Marca, Modelo, Consulta → solución) | https://app.notion.com/p/35971858642d806cbaa8c7a29619ad54 (data source `collection://35971858-642d-808e-a44a-000b49e9f910`) |
| **Notion** — base "Material del catálogo - Medify" | Material que carga el equipo desde la página (links, datos para vender, objeciones, consultas) | https://app.notion.com/p/42871858642d81b1949cfabea6933a5b — se lee en vivo, no hace falta pasarlo al código |
| **Google Drive de Medify** | Carpetas de instalación, capacitación, manuales y servicio técnico por equipo | Links en `SDL`; requieren cuenta de Medify |
| **Medify / proveedores** | Datos comerciales (por ahora solo iRay Mars y Venu) | `com` de cada ficha |

El catálogo **no se sincroniza solo**: cuando se agregan consultas al Notion o carpetas al Drive, hay que sumarlas a `src/data/datos.js` (a mano o pidiéndoselo a Claude Code con el Notion conectado).

---

## 8. Ver el sitio en tu computadora

Requisito: **Node.js** (versión LTS, https://nodejs.org). La primera vez, desde la carpeta del proyecto:

```bash
npm install        # baja las dependencias a node_modules/
```

Comandos:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el sitio en http://localhost:5173 y lo actualiza solo cada vez que guardás un archivo |
| `npm run build` | Genera la versión para publicar en `dist/` |
| `npm run preview` | Sirve `dist/` para probar la versión publicable |
| `npm run lint` | Revisa el código con ESLint |
| `npm run check` | Busca contraseñas o precios que se hayan colado en el contenido |

Para probar la carga de material en tu computadora, copiá `.env.example` como `.env.local` y completá `NOTION_TOKEN` (ver 10.1). `npm run dev` ejecuta la función sin instalar nada más. Sin ese archivo, todo lo demás funciona igual.

Requiere conexión a internet solo para las tipografías (Google Fonts) y para abrir los links del Drive y Notion.

---

## 9. Subir a GitHub

1. Crear un repositorio **privado** vacío en GitHub (por ejemplo `medify-catalogo`), sin README ni .gitignore.
2. Desde la carpeta del proyecto:
   ```bash
   git add .
   git commit -m "Catálogo Medify: versión inicial"
   git branch -M main
   git remote add origin https://github.com/<usuario-u-organizacion>/medify-catalogo.git
   git push -u origin main
   ```
   Con GitHub CLI: `gh repo create medify-catalogo --private --source=. --push`.
3. Cada cambio posterior: `git add . && git commit -m "Describe el cambio" && git push`.

---

## 10. Publicar en Vercel

1. En vercel.com → **Add New… → Project** → importar el repositorio de GitHub.
2. Configuración:
   - **Framework Preset:** Vite (lo detecta solo; `vercel.json` ya fija los comandos)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. **Deploy.** Cada `git push` a `main` vuelve a publicar solo; las otras ramas generan vistas previas.
4. `vercel.json` ya agrega: no indexar, `nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy` y caché larga para `assets/`: Vite les pone un código en el nombre que cambia con cada build, así que los cambios se ven apenas se publican.

**Acceso restringido.** El sitio tiene su propio ingreso con usuario y contraseña (sección 10.2), que funciona en el plan gratuito. No hace falta activar *Deployment Protection* de Vercel.

### 10.1 Activar la carga de material (Notion)

1. **Crear la integración del Notion.** En https://www.notion.so/profile/integrations → *Nueva integración* → tipo **Interna**, nombre "Catálogo Medify", el espacio de trabajo de Medify. En *Capacidades* marcar **Leer contenido**, **Insertar contenido** y **Actualizar contenido** (esta última hace falta para adjuntar los archivos a la fila). Copiar la **clave secreta** (empieza con `ntn_`).
2. **Darle acceso a la base.** Abrir "Material del catálogo - Medify" en el Notion → menú **•••** → *Conexiones* → agregar "Catálogo Medify". La integración solo ve esa base.
3. **Cargar las variables en Vercel.** *Settings → Environment Variables*:
   - `NOTION_TOKEN`: la clave secreta del paso 1.
   - `NOTION_MATERIAL_DB`: `42871858642d81b1949cfabea6933a5b`.
   - Los usuarios del sitio (`EDITOR_USUARIO`, `EDITOR_CLAVE`, `LECTOR_USUARIO`, `LECTOR_CLAVE`): ver 10.2. Con ellos, los pasos de `MATERIAL_CLAVE` y del link privado no hacen falta.
   - `MATERIAL_CLAVE` (solo si **no** se usa el ingreso con usuario): la clave del **link privado para editar**. Usar solo letras, números y guiones (por ejemplo `medify-ventas-2026`). Sin clave, cualquiera que tenga el link del sitio puede editar.
4. **Volver a publicar** (*Deployments → Redeploy*) para que tome las variables.
5. **Armar el link privado para editar** y pasárselo solo a quienes van a cargar contenido: `https://medifyweb.vercel.app/#equipo=<MATERIAL_CLAVE>`. Al abrirlo una vez, ese navegador queda habilitado para editar (se guarda en `localStorage`, `medify-clave`) y la clave se saca sola de la barra de direcciones. Con el link común el sitio se ve igual, pero sin los botones de edición.
   - Si el link privado se reenvía a quien no corresponde: cambiar `MATERIAL_CLAVE` en Vercel, volver a publicar y mandar el link nuevo. Los navegadores con la clave vieja, al intentar guardar, ven "El link para editar cambió" y dejan de mostrar los botones.

La clave del Notion queda solo en Vercel: nunca llega al navegador ni se sube a GitHub (`.env.local` está en `.gitignore`).

### 10.2 Usuarios: editor y solo lectura

1. **Elegir los dos usuarios.** Un nombre de usuario corto para cada uno (por ejemplo `comercial` y `consulta`; no distingue mayúsculas) y una contraseña larga para cada uno (12 caracteres o más, distinta de cualquier otra cuenta de Medify). Guardarlas en un gestor de contraseñas: no van en el código, ni en el README, ni en el chat.
2. **Cargarlas en Vercel.** *Settings → Environment Variables* (marcar Production y Preview):
   - `EDITOR_USUARIO` y `EDITOR_CLAVE`: el usuario que puede agregar, editar y sacar.
   - `LECTOR_USUARIO` y `LECTOR_CLAVE`: el usuario que solo ve.
   - Se puede cargar uno solo de los dos. Apenas hay una contraseña cargada, todo el sitio pide ingreso.
3. **Volver a publicar** (*Deployments → Redeploy*).
4. **Probar en una ventana de incógnito:** tiene que aparecer la página Ingresar; con el usuario de solo lectura no aparecen los botones ✎ ✕ "+ Agregar"; con el editor sí.
5. **Pasarle a cada persona su usuario y contraseña** por un canal privado.

- **Cambiar una contraseña:** editar la variable en Vercel y volver a publicar. Todas las sesiones abiertas se cierran y cada uno vuelve a entrar con la contraseña nueva.
- **Sacar el ingreso:** borrar las cuatro variables y volver a publicar; el sitio vuelve a quedar abierto con el link.
- Para probar en la computadora (`npm run dev`), las mismas variables van en `.env.local`. Sin ellas, el sitio local se abre sin pedir ingreso.
- La protección la hace `middleware.js` (Routing Middleware de Vercel, disponible en el plan gratuito) antes de servir cualquier archivo. La sesión es una cookie firmada con una clave que sale de `NOTION_TOKEN` y de las contraseñas: por eso no hay que cargar otra variable secreta.

**Dominio propio** (opcional): *Settings → Domains* (por ejemplo `catalogo.medifyargentina.com`, configurando el DNS que indique Vercel).

---

## 11. Trabajar con Claude Code

`CLAUDE.md` le explica a Claude Code la estructura, las reglas (sin contraseñas, sin precios, sin inventar datos) y las tareas frecuentes. Ejemplos de pedidos:

- "Agregá el ecógrafo BMV S12 con estas carpetas: …"
- "Traé del Notion las consultas nuevas de bombas de infusión y sumalas" (con el conector de Notion habilitado).
- "Cargá los datos comerciales del Edan X12 con este folleto" (adjuntando el PDF).
- "Cambiá el texto de la guía de venta de ecógrafos según estas notas del equipo comercial."

Después de cada cambio: `npm run lint`, `npm run check` y `npm run build`; revisar el sitio con `npm run dev` y hacer commit + push.

---

## 12. Diseño e identidad visual

Basado en la web pública de Medify (medifyargentina.com):

| Elemento | Valor |
|---|---|
| Turquesa principal | `#2DB5B3` |
| Turquesa claro | `#B0E3E2` |
| Texto turquesa | `#1D7472` |
| Texto oscuro | `#212529` / `#303A3D` |
| Tipografías | Montserrat (títulos, en mayúsculas en las tarjetas) · Roboto (texto) |
| Estilo | Barra superior blanca redondeada con el logotipo "medify.", tarjetas planas, buscadores blancos |

Los colores se usan mediante variables CSS (`--card`, `--ink`, `--ink2`, `--tt`, `--tint`, `--soft`, `--line`…). El modo oscuro redefine esas variables en `html[data-theme="dark"]`. Pensado para escritorio (contenido de ~1200 px de ancho con índice lateral); debajo de 900 px el índice se oculta.

---

## 13. Pendientes y datos a confirmar

**Links repetidos o pegados**
- Suntech y la instalación del RWD R660 tienen el mismo link (`1TO8Y40No…`).
- La unidad dental RWD D-S y el cavitador RWD D-SW tienen el mismo link (`1U4uP_0sEgf…`).
- Dawei ELITE: capacitación y manual tienen el mismo link.
- Carpetas sin nombre definido: Jaulas Hayeapet (3), Hayeapet HVOT-003 (2), RWD D-PRO y DU-2000 ("Carpeta general").

**Marcas o modelos a confirmar**
- "Marca a confirmar": Arco en C, vCT-905 Plus, vCT-915, Turbottom 1S/3S, mesas HWB-101 y HDT-001, Máscaras.
- Swortech: falta el nombre del modelo.
- Carestream "DirectView CR": confirmar el nombre (se describió como radiología directa).
- Sonoair, SonoEye y Sono Max7 Vet cargados como Chison; Endoscopio rígido, Sondas y MVE 9215 como Aohua; SonoScape como ficha aparte (¿va con Medisono?).
- Canis 2 figura en el Notion con marca iRay; en el catálogo está como Canis.
- Notion "MEV" asignado al MVE 9215.
- RWD DS1: está en Digitalizadores; ¿pasa a Odontología › Radiología dental?

**Equipos con consultas en el Notion que no están en el catálogo**: Mindray DP10 (ecógrafo), Contec CA10M (capnógrafo), Enmind S7 (bombas; el S7P ya tiene ficha) y motor de neurocirugía Bluesao.

**Nombres a confirmar de la última carga**
- "Fuljim Prima T2": se cargó como **Fujifilm Prima T2** (lector de placas CR).
- "Ahoua": se cargó como **Aohua**, la marca que ya estaba en el catálogo y en el Notion.
- "BMW AIG": se cargó como **BMV AIG**, por la marca BMV del catálogo.
- RWD **RSV**, **640** y **580S**: los otros modelos RWD llevan la R adelante (R660, R650); confirmar si corresponde R640 y R580S.
- SuperStarMed **ECO-800-BII**: no se encontró información pública; quedó en "Bisturíes" con una guía de venta general.
- Tonómetro **FA-800**: falta la marca.
- "Comparaciones con Mindray" (bombas): es material para cargar desde la página, en "Pitch y material de venta", para todas las bombas.

**Cirugía y laboratorio**
- Bluesao WarmAir: la consulta "Sonido modo Standby" del Notion está vacía; se carga cuando tenga contenido.
- Laboratorio clínico: hay una carpeta del Drive por tipo de equipo, sin modelos separados. Agitadores, centrífugas y microscopios figuran con "Marca a confirmar"; los analizadores son Edan (falta el nombre de cada modelo).

**Contenido por completar**
- Traumatología: las 4 fichas (Motores, Set PRCL, Set TPLO, Instrumental general) están presentadas sin carpetas del Drive; faltan las carpetas, las marcas y los modelos. La guía del Set PRCL es general: completarla cuando se confirme la indicación y el contenido del set.
- Datos comerciales propios (pitch, specs, diferenciales) de los 76 modelos con ficha básica.
- Revisión de las guías "Para vender" por el equipo comercial.
- Página "Medidas" del Dawei ASL500C en Notion: está vacía.

---

## 14. Historial de decisiones

- Primero se armó una guía técnica y de campo del portfolio; después se pasó a este catálogo para Comercial y Servicio técnico.
- Se publicó inicialmente en Google Sites (inserción de página completa); ahora se migra a GitHub + Vercel.
- Se descartó incrustar fotos y videos: se enlazan las carpetas del Drive para que el sitio siga liviano y respete los permisos de Medify.
- Las consultas del Notion se muestran con su mismo patrón (consulta → solución), cerradas por defecto.
- Se sacaron: carteles grandes del inicio, resumen, WhatsApp, cuestionario de recomendación, pestaña "Mantenimiento y repuestos", "Fuentes de estos datos" y toda mención a precios.
- Se pasó de HTML + JS plano a **React + Vite** (componentes, recarga en vivo, ESLint y build). El contenido (`datos.js`, `ventas.js`) y los estilos se mantuvieron igual.
- Se sacó el comparador de modelos: no aportaba para el trabajo de Comercial ni de Servicio técnico.
- Se sacaron las 3 fichas de ejemplo de Traumatología (datos inventados) y se cargaron las 4 reales, todavía sin carpetas.
- Revisión de la parte de venta: se sacaron duplicados (el pitch y las características se repetían en el encabezado, los datos del Notion aparecían en dos pestañas, los links del Drive en dos lugares), la cantidad de consultas resueltas del "Respaldo" y los avisos internos que figuraban como beneficios; se sumaron los accesorios a la propuesta y las preguntas propias del modelo a las objeciones. Documentos de Comercial ya no muestra carpetas faltantes.
- Los archivos de venta (pitch en audio, folletos) se guardan dentro del catálogo (`public/media/`) en vez de enlazarse al Drive: se escuchan y descargan desde la ficha. Los carga quien mantiene el catálogo.
- Las fichas de Mars 1417V, Mars 1717V-VSI y Venu 1717XV pasaron de "Datos reales" a "Ficha básica" como las demás: sus datos comerciales salen de fuentes públicas y no están confirmados por Medify. Siguen primeras en Digitalizadores por la lista `PRIMEROS`.
- Se sacó el filtro por características en la lista de cada tipo de equipo: queda solo el filtro por marca.
- Cambiar entre Comercial y Servicio técnico mantiene el equipo (o la línea) que se está viendo.
- Versión para celular y tablet: la página ya no es más ancha que la pantalla; el encabezado pasa a logo + menú ☰ (secciones, modo oscuro e índice); el inicio, "Todos los equipos" y la ficha se acomodan a una columna. Las reglas están al final de `estilos.css` y solo aplican debajo de 900 px, así que la computadora no cambia.
- Nueva tanda de equipos: digitalizadores Mars 1013X, Mars 1417X y Prima T2 (el Luna pasa a Luna 1013XE); rayos X RV-5A, JK-CB101, PXP50HF1 (el RV 5C pasa a Dawei); ecógrafos Chison QBit, Edan y Medify; endoscopios VET1200, 6010Q y Aniviz; pistola de inseminación AIG; anestesia RSV, 640 y 580S; bombas S7P, AIM-100 y AIP-200; electrocardiógrafos (tipo nuevo); autoclaves (tipo nuevo); bisturí ECO-800-BII (el tipo pasa a llamarse "Bisturíes"); mesas HVOT-001 y HVOT-003 (antes en Camillas); cavitador D-Prime; líneas nuevas Oftalmología y Productos discontinuados. Accesorios por tipo de equipo: Chaleco (importante) para los digitalizadores y Transductores para los ecógrafos, con link opcional.
- Se sacó la sección "Próximo paso" de "Para vender": eran los mismos pasos genéricos en todos los equipos y no aportaban.
- El equipo carga material desde la página y se guarda en el Notion (no en una base de datos aparte): ya lo usan y se corrige sin tocar el código. Se publica sin revisión previa (decisión de Medify); por eso conviene usar la clave del equipo.
- La clave del equipo dejó de escribirse en el formulario: va dentro de un **link privado para editar** (`…/#equipo=<clave>`). Con el link común el sitio se ve sin botones de edición.
- En Servicio técnico se muestra primero la pestaña de carpetas y después Problemas; en Comercial, primero "Para vender".
- **Volvió el comparador**, rehecho sobre lo que realmente tienen las fichas: compara sobre todo los documentos del Drive y los problemas del Notion (las especificaciones están en pocas fichas), permite comparar una sola sección, suma modelos desde la propia pantalla, hasta 4 a la vez, incluye lo cargado por el equipo y se recuerda en el navegador.
- Se sumaron las pestañas **Marketing** (Comercial) y **Procesos** (las dos áreas), cargadas desde la página como el resto del material. Los procesos se arman con bloques fijos en lugar de un dibujo libre: se cargan rápido, se ven bien en el celular y quedan legibles en el Notion. Pueden cargarse para todos los equipos de una vez, porque muchos procesos de ingreso y egreso son iguales para todo el catálogo. Las pestañas nuevas van al final para no cambiar los links que abren una pestaña por su número.
- Las **especificaciones** se pueden completar desde la página ("Completar especificaciones", con una lista fija de datos por tipo de equipo) o en bloque a partir de los PDF del Drive que se bajan a `fichas-drive/`. La lista fija hace que el comparador alinee los datos de todos los modelos; los valores siguen saliendo solo de la documentación.
- Todo el sitio pasó a pedir **usuario y contraseña**, con dos usuarios: editor (ve y edita) y solo lectura (solo ve). Los usuarios se cargan como variables de Vercel en lugar de una base de datos, porque son dos y no cambian seguido. Reemplaza al link privado para editar, que queda solo como alternativa si no se configura el ingreso.

---

## 15. Apéndice: inventario completo

Generado a partir de `datos.js`. "Consultas Notion" cuenta también las consultas que aplican a toda la marca o a todo el tipo de equipo.

### Traumatología (4 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Motores | Marca a confirmar | Motores (general) | `tra-motores` | Ficha básica | Pendiente | — |
| Set PRCL | Marca a confirmar | Set PRCL | `tra-set-prcl` | Ficha básica | Pendiente | — |
| Set TPLO | Marca a confirmar | Set TPLO | `tra-set-tplo` | Ficha básica | Pendiente | — |
| Instrumental general | Marca a confirmar | Instrumental general | `tra-instrumental` | Ficha básica | Pendiente | — |

### Diagnóstico por imágenes (76 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Digitalizadores | iRay | Mars 1417V | `mars-1417v` | Ficha básica | Instalación · Capacitación · Manual | 11 |
| Digitalizadores | iRay | Mars 1717V-VSI | `mars-1717v` | Ficha básica | Instalación · Capacitación · Manual | 11 |
| Digitalizadores | iRay | Venu 1717XV | `venu-1717xv` | Ficha básica | Instalación · Capacitación · Manual | 12 |
| Digitalizadores | AGFA | CR 10/20/30 | `agfa-cr` | Ficha básica | Capacitación · Manual | 3 |
| Digitalizadores | Careray | CW750 | `careray-cw750` | Ficha básica | Instalación · Capacitación · Manual | 6 |
| Digitalizadores | Careray | CW1500 | `careray-cw1500` | Ficha básica | Información de servicio técnico | 3 |
| Digitalizadores | Carestream | DirectView CR | `carestream-directview` | Ficha básica | **Sin info en el Drive** | 2 |
| Digitalizadores | Carestream | Vita Flex | `carestream-vitaflex` | Ficha básica | **Sin info en el Drive** | 3 |
| Digitalizadores | Fujifilm | Prima T2 | `fujifilm-primat2` | Ficha básica | Pendiente | 2 |
| Digitalizadores | iRay | Luna 1013XE | `luna` | Ficha básica | Carpeta del Drive | 8 |
| Digitalizadores | iRay | Mars 1013X | `iray-mars1013x` | Ficha básica | Pendiente | 8 |
| Digitalizadores | iRay | Mars 1417X | `iray-mars1417x` | Ficha básica | Pendiente | 9 |
| Digitalizadores | Pixxgen | Pixx1417 | `pixxgen-pixx1417` | Ficha básica | Instalación · Capacitación · Información de servicio técnico | 4 |
| Digitalizadores | RWD | DS1 | `rwd-ds1` | Ficha básica | Instalación · Manual | 2 |
| Digitalizadores | Swortech | Swortech (general) | `swortech` | Ficha básica | Carpeta del Drive | 2 |
| Rayos X | Canis | Canis 2 | `canis-2` | Ficha básica | Instalación · Manual · Medidas del pie | 1 |
| Rayos X | Canis | Canis 5C | `canis-5c` | Ficha básica | Manual · Software | — |
| Rayos X | Dawei | RV 5C | `dawei-rv5c` | Ficha básica | Instalación | 1 |
| Rayos X | Dawei | RV32A/B | `dawei-rv32ab` | Ficha básica | Instalación · Manuales · Servicio técnico | 4 |
| Rayos X | Dawei | RV32C | `dawei-rv32c` | Ficha básica | Instalación · Capacitación | 1 |
| Rayos X | Dawei | RV32D | `dawei-rv32d` | Ficha básica | Instalación · Manual | 1 |
| Rayos X | DSJ | Portátil DP | `dsj-portatil-dp` | Ficha básica | Capacitación | — |
| Rayos X | DSJ | Rodante RX | `dsj-rodante-rx` | Ficha básica | **Sin info en el Drive** | — |
| Rayos X | Ecoray | 90BT | `ecoray-90bt` | Ficha básica | Manual · Servicio técnico general | — |
| Rayos X | Poskom | PXP50HF1 | `poskom-pxp50hf1` | Ficha básica | Pendiente | — |
| Rayos X | Poskom | VET20BT | `poskom-vet20bt` | Ficha básica | Manual | 1 |
| Rayos X | Vetoo | JK-CB101 | `vetoo-jkcb101` | Ficha básica | Pendiente | — |
| Rayos X | Vetoo | RV-5A | `vetoo-rv5a` | Ficha básica | Pendiente | 1 |
| Arcos en C | Marca a confirmar | Arco en C (general) | `arco-c` | Ficha básica | Carpeta del Drive | — |
| Tomógrafos | Marca a confirmar | Turbottom 1S / 3S | `turbottom` | Ficha básica | Carpeta del Drive | — |
| Tomógrafos | Marca a confirmar | vCT-905 Plus | `vct-905plus` | Ficha básica | Carpeta del Drive | — |
| Tomógrafos | Marca a confirmar | vCT-915 | `vct-915` | Ficha básica | Carpeta del Drive | — |
| Tomógrafos | Neusoft | Neusoft (general) | `neusoft` | Ficha básica | Carpeta del Drive | — |
| Ecógrafos | BMV | L70 | `bmv-l70` | Ficha básica | Capacitación · Manual | — |
| Ecógrafos | BMV | S5 Plus | `bmv-s5plus` | Ficha básica | Capacitación · Guía de uso rápido · Instalación · Manual · Servicio técnico general | 8 |
| Ecógrafos | BMV | S7 | `bmv-s7` | Ficha básica | Capacitación · Instalación · Manual | — |
| Ecógrafos | BMV | S9 | `bmv-s9` | Ficha básica | Capacitación · Instalación · Manual | — |
| Ecógrafos | BMV | S10 | `bmv-s10` | Ficha básica | Capacitación · Instalación · Manual | — |
| Ecógrafos | Chison | ECO1 | `chison-eco1` | Ficha básica | Carpeta general · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | ECO2 | `chison-eco2` | Ficha básica | Capacitación · Instalación · Manual · Generales · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 8 |
| Ecógrafos | Chison | ECO6 | `chison-eco6` | Ficha básica | Capacitación · Manual · Clave de activación · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 6 |
| Ecógrafos | Chison | QBit 3 | `chison-qbit3` | Ficha básica | Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | QBit 5 | `chison-qbit5` | Ficha básica | Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | QBit 7 | `chison-qbit7` | Ficha básica | Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | QBit 9 | `chison-qbit9` | Ficha básica | Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | Sono Max7 Vet | `chison-max7vet` | Ficha básica | Carpeta del Drive · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Chison | SonoAir | `chison-sonoair` | Ficha básica | Capacitación · Instalación · Servicio técnico · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 5 |
| Ecógrafos | Chison | SonoEye | `chison-sonoeye` | Ficha básica | Instalación · Cambio de clave (todos los Chison) · Medidas obstétricas (todos los Chison) | 2 |
| Ecógrafos | Dawei | ELITE | `dawei-elite` | Ficha básica | Capacitación · Manual | 3 |
| Ecógrafos | Dawei | S1 | `dawei-s1` | Ficha básica | Capacitación | — |
| Ecógrafos | Dawei | SLITE | `dawei-slite` | Ficha básica | Capacitación · Manual | 2 |
| Ecógrafos | Dawei | Y6 | `dawei-y6` | Ficha básica | Carpeta del Drive | — |
| Ecógrafos | Edan | AX3vet | `edan-ax3vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | AX9vet | `edan-ax9vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | DUS60vet | `edan-dus60vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | LX3vet | `edan-lx3vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | LX6vet | `edan-lx6vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | LX9vet | `edan-lx9vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Edan | U60vet | `edan-u60vet` | Ficha básica | Pendiente | — |
| Ecógrafos | Kaixin | RKU10 / BOVI10 | `kaixin-rku10` | Ficha básica | Capacitación · Manual | — |
| Ecógrafos | Kaixin | V1 | `kaixin-v1` | Ficha básica | Capacitación · Instalación · Manual · Condiciones de Wi-Fi | — |
| Ecógrafos | Medify | i1 | `medify-i1` | Ficha básica | Pendiente | — |
| Ecógrafos | Medify | i3 | `medify-i3` | Ficha básica | Pendiente | — |
| Ecógrafos | Medify | i10 | `medify-i10` | Ficha básica | Pendiente | — |
| Ecógrafos | Medisono | Medisono (general) | `medisono` | Ficha básica | Manual | — |
| Ecógrafos | SonoScape | SonoScape (general) | `sonoscape` | Ficha básica | Servicio técnico SonoScape | — |
| Endoscopía | Aohua | 6010Q | `aohua-6010q` | Ficha básica | Pendiente | — |
| Endoscopía | Aohua | DEV3112 | `aohua-dev3112` | Ficha básica | Capacitación · Manual | — |
| Endoscopía | Aohua | Endoscopio rígido | `aohua-rigido` | Ficha básica | Capacitación · Manual · Servicio técnico | — |
| Endoscopía | Aohua | MVE 9215 | `aohua-mve9215` | Ficha básica | Carpeta del Drive | 1 |
| Endoscopía | Aohua | OR100 | `aohua-or100` | Ficha básica | Capacitación · Manual · Servicio técnico | 3 |
| Endoscopía | Aohua | Sondas | `aohua-sondas` | Ficha básica | Carpeta del Drive | — |
| Endoscopía | Aohua | VET1200 | `aohua-vet1200` | Ficha básica | Pendiente | — |
| Endoscopía | BMV | Aniviz | `bmv-aniviz` | Ficha básica | Pendiente | — |
| Endoscopía | Hugemed | Hugemed (general) | `hugemed` | Ficha básica | Carpeta del Drive | — |
| Pistolas de inseminación | BMV | AIG | `bmv-aig` | Ficha básica | Pendiente | — |

### Soporte y monitoreo (24 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Monitores multiparamétricos | Edan | X8 | `edan-x8` | Ficha básica | Capacitación (con capnografía) | 1 |
| Monitores multiparamétricos | Edan | X10 | `edan-x10` | Ficha básica | Capacitación · Manual · Guía de mantenimiento · Troubleshooting · Video de servicio técnico | 5 |
| Monitores multiparamétricos | Edan | X12 | `edan-x12` | Ficha básica | Capacitación y capnografía · Manual · Datasheet · Guía de mantenimiento · Troubleshooting | 1 |
| Monitores multiparamétricos | Suntech | Suntech (general) | `suntech` | Ficha básica | Carpeta del Drive | — |
| Máquinas de anestesia | RWD | 580S | `rwd-580s` | Ficha básica | Kit de instrumentación (todas las RWD) | 1 |
| Máquinas de anestesia | RWD | 640 | `rwd-640` | Ficha básica | Kit de instrumentación (todas las RWD) | 1 |
| Máquinas de anestesia | RWD | R420 | `rwd-r420` | Ficha básica | Instalación (1) · Instalación (2) · Manual · Kit de instrumentación (todas las RWD) | 4 |
| Máquinas de anestesia | RWD | R610 | `rwd-r610` | Ficha básica | Capacitación · Kit de instrumentación (todas las RWD) | 1 |
| Máquinas de anestesia | RWD | R650 | `rwd-r650` | Ficha básica | Capacitación · Instalación (1) · Instalación (2) · Manual · Kit de instrumentación (todas las RWD) | 1 |
| Máquinas de anestesia | RWD | R660 | `rwd-r660` | Ficha básica | Instalación · Manual · Kit de instrumentación (todas las RWD) | 1 |
| Máquinas de anestesia | RWD | RSV | `rwd-rsv` | Ficha básica | Kit de instrumentación (todas las RWD) | 1 |
| Capnógrafos | RWD | RM-C2 | `rwd-rmc2` | Ficha básica | Carpeta del Drive | — |
| Bombas de infusión | Dawei | AIM-100 | `dawei-aim100` | Ficha básica | Pendiente | — |
| Bombas de infusión | Dawei | AIP-200 | `dawei-aip200` | Ficha básica | Pendiente | — |
| Bombas de infusión | Enmind | S3 | `enmind-s3` | Ficha básica | Capacitación · Manual · Servicio técnico general | 1 |
| Bombas de infusión | Enmind | S7P | `enmind-s7p` | Ficha básica | Pendiente | 1 |
| Bombas de infusión | Enmind | V3 | `enmind-v3` | Ficha básica | Capacitación · Manual · Bugs conocidos | 3 |
| Bombas de infusión | Enmind | V7 | `enmind-v7` | Ficha básica | **Sin info en el Drive** | — |
| Concentradores de oxígeno | Canta | VH5 | `canta-vh5` | Ficha básica | Capacitación · Instalación · Manual · Servicio técnico | 2 |
| Concentradores de oxígeno | RWD | ROC5A | `rwd-roc5a` | Ficha básica | Manual | — |
| Máscaras | Marca a confirmar | Máscaras (general) | `mascaras` | Ficha básica | Carpeta del Drive | — |
| Electrocardiógrafos | Contec | ECG 100vet | `contec-ecg100vet` | Ficha básica | Pendiente | — |
| Electrocardiógrafos | Contec | ECG 300vet | `contec-ecg300vet` | Ficha básica | Pendiente | — |
| Electrocardiógrafos | Edan | VE-1200 | `edan-ve1200` | Ficha básica | Pendiente | — |

### Cirugía y rehabilitación (8 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Bisturíes | Dawei | AUS-200 Vet | `dawei-aus200` | Ficha básica | Capacitación · Manual | 1 |
| Bisturíes | SuperStarMed | ECO-800-BII | `superstarmed-eco800bii` | Ficha básica | Pendiente | — |
| Láser de CO₂ | Lumsail | BS-COL1 | `lumsail-bscol1` | Ficha básica | Capacitación · Manual · Calibración | — |
| Colchones térmicos | Bluesao | WarmAir Vet | `bluesao-warmair` | Ficha básica | Carpeta general | — |
| Terapia láser | RWD | RLT-16 | `rwd-rlt16` | Ficha básica | Manual | — |
| Terapia láser | RWD | RLT-24 | `rwd-rlt24` | Ficha básica | Manual | — |
| Autoclaves | Biobase | A18vet | `biobase-a18vet` | Ficha básica | Pendiente | — |
| Autoclaves | Biobase | A23vet | `biobase-a23vet` | Ficha básica | Pendiente | — |

### Mobiliario e iluminación (8 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Jaulas de internación | Hayeapet | Jaulas Hayeapet (general) | `hayeapet-jaulas` | Ficha básica | Carpeta 1 · Carpeta 2 · Carpeta 3 | — |
| Jaulas de internación | RWD | CU510 | `rwd-cu510` | Ficha básica | Carpeta del Drive | — |
| Jaulas de internación | RWD | CU519 / CU520 | `rwd-cu519` | Ficha básica | Carpeta del Drive | — |
| Mesas | Hayeapet | HVOT-001 | `hayeapet-hvot001` | Ficha básica | Pendiente | 1 |
| Mesas | Hayeapet | HVOT-003 | `hayeapet-hvot003` | Ficha básica | Carpeta 1 · Carpeta 2 · Carpeta general de camillas | 2 |
| Mesas | Marca a confirmar | HDT-001 | `mesa-hdt001` | Ficha básica | Carpeta del Drive | — |
| Mesas | Marca a confirmar | HWB-101 | `mesa-hwb101` | Ficha básica | Carpeta del Drive | — |
| Lámparas cialíticas | Dawei | ASL-500 | `dawei-asl500` | Ficha básica | Instalación · Manual · Ajuste de tornillos | — |

### Odontología (7 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Unidades dentales | RWD | D-PRO | `rwd-dpro` | Ficha básica | Carpeta general · Manual | — |
| Unidades dentales | RWD | D-S | `rwd-ds` | Ficha básica | Carpeta del Drive | — |
| Unidades dentales | RWD | DU-2000 | `rwd-du2000` | Ficha básica | Manual · Carpeta general | — |
| Radiología dental | RWD | X5000 CMOS | `rwd-x5000` | Ficha básica | Carpeta del Drive | 1 |
| Cavitadores dentales | RWD | D-Prime | `rwd-dprime` | Ficha básica | Pendiente | — |
| Cavitadores dentales | RWD | D-SW | `rwd-dsw` | Ficha básica | Carpeta del Drive | — |
| Cavitadores dentales | Senmy | N101 | `senmy-n101` | Ficha básica | Carpeta del Drive | — |

### Laboratorio clínico (5 fichas)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Agitadores | Marca a confirmar | Agitadores (general) | `lab-agitadores` | Ficha básica | Carpeta general | — |
| Analizadores de gases | Edan | Analizadores de gases (general) | `edan-gases` | Ficha básica | Carpeta general | — |
| Analizadores hematológicos | Edan | Analizadores hematológicos (general) | `edan-hemato` | Ficha básica | Carpeta general | — |
| Centrífugas | Marca a confirmar | Centrífugas (general) | `lab-centrifugas` | Ficha básica | Carpeta general | — |
| Microscopios | Marca a confirmar | Microscopios (general) | `lab-microscopios` | Ficha básica | Carpeta general | — |

### Oftalmología (1 ficha)

| Tipo | Marca | Modelo | `id` | Estado | Carpetas del Drive | Consultas Notion |
|---|---|---|---|---|---|---|
| Tonómetros | Marca a confirmar | FA-800 | `tonometro-fa800` | Ficha básica | Pendiente | — |

### Productos discontinuados (0 fichas)

Todavía no hay equipos en esta línea.

