# CLAUDE.md — Catálogo Medify

Instrucciones para Claude Code cuando trabaje en este repositorio. La documentación completa está en `README.md`.

## Qué es
App web en **React + Vite** con el catálogo interno de equipamiento veterinario de Medify. El build genera un sitio estático (`dist/`) que se publica en Vercel. Lo usan dos áreas:
- **Comercial** — objetivo: cerrar ventas. Pestañas: Para vender · Especificaciones · Documentos.
- **Servicio técnico** — objetivo: resolver problemas rápido. Pestañas: Servicio técnico (carpetas del Drive) · Problemas (registro del Notion).

Prioridad: computadora de escritorio, con versión adaptada para celular y tablet (reglas al final de `estilos.css`, debajo de 900 px, y menú ☰ en `Layout.jsx`). Al agregar pantallas o componentes, revisar que en 360 px de ancho la página no sea más ancha que la pantalla.

## Archivos
- `src/data/datos.js` — TODO el contenido: íconos (`IC`), fichas (`ITEMS`), consultas del Notion (`FAQ`), tipos de equipo (`GRP`), carpetas del Drive (`SDL`). Exporta todo al final.
- `src/data/ventas.js` — guía "Para vender" por tipo de equipo (`SALES`) y consultas útiles para el cliente (`COMF`, `comFacts`).
- `src/lib/catalogo.js` — líneas (`CATS`, `ORDER_COM`, `ORDER_TEC`), tipo → línea (`CAT_OF`), estados (`ST`), pestañas (`TABS`) y utilidades (`norm`, `byId`, `toCat`, `toGrp`…).
- `src/lib/buscador.js` — sinónimos (`SYN`), tolerancia a errores de tipeo, índice de búsqueda (`IDX`).
- `src/lib/glosario.js` — glosario base (`GLOSS_BASE`) y términos guardados en el navegador.
- `src/store.jsx` — estado compartido (`useApp()`): `S` (área, vista, línea, tipo, ficha, pestaña, filtros), `go`, `openItem`, comparador (`cmp`, `toggleCmp`, `setCmp`; hasta `MAX_CMP` modelos, guardado en `medify-comparar`), recientes, glosario y avisos. El contexto vive aparte, en `src/appContext.js`, para que la recarga en vivo no lo rompa al editar los datos: no importar datos ahí.
- `src/components/` — piezas reutilizables (`ui.jsx`: `Ico`, `Badge`, `Chips`, `Gl`, `Ext`…; `Layout.jsx`; `SideIndex.jsx`; `ModelCard.jsx`).
- `src/views/` — una vista por pantalla (`Home`, `Category`, `Item`, `Compare`, `Glossary`); `views/tabs/` tiene las pestañas de la ficha. `Compare.jsx` es el comparador (secciones Drive, Problemas, Especificaciones y datos, Para vender); la casilla `CmpCheck` está en `ModelCard.jsx` y la bandeja `CompareTray` en `Layout.jsx`.
- `src/lib/bases.js` — contenido base de cada sección editable (`baseDe(seccion, ficha)`), compartido por las pestañas y el comparador; `specsDe(ficha, material)` = especificaciones como se ven (ficha + equipo, ordenadas). `src/lib/fichaTecnica.js` — nombres de los datos técnicos por tipo de equipo (`camposDe`, `ordenarDatos`, `claveDato`); los usan el formulario "Completar especificaciones" (`src/components/FormSpecs.jsx`) y el comparador, que empareja los datos por nombre. `src/lib/carpetas.js` — orden (`ORDEN_CARPETAS`) y nombre corto (`NOMBRE_CARPETA`) de cada tipo de carpeta del Drive.
- `src/styles/estilos.css` — estilos. El modo oscuro se define con variables CSS al final (`html[data-theme="dark"]`).
- `public/` — archivos que se copian tal cual (favicon, robots.txt).
- `api/material.js` — única función de servidor (Vercel): lee el material "Publicado" y guarda los envíos ya como "Publicado" (sin revisión; "Rechazado" lo saca de la página) en la base. También recibe archivos de hasta 4 MB (cuerpo `application/octet-stream` + datos en el encabezado `x-material`), los sube con la API de archivos del Notion (versión `2026-03-11`, solo para esas llamadas) y los adjunta en la columna Archivo; la integración necesita Leer, Insertar y Actualizar contenido del Notion "Material del catálogo - Medify". Variables: `NOTION_TOKEN`, `NOTION_MATERIAL_DB` y, solo si no está el ingreso con usuario, `MATERIAL_CLAVE` (clave del link privado para editar: `…/#equipo=<clave>`, ver `claveDelLink` en `src/lib/material.js`); ver `.env.example`. Con el ingreso activo, solo la sesión con rol `editor` puede guardar (403 para el lector, 401 sin sesión). `vite.config.js` la atiende también en `npm run dev`.
- **Ingreso con usuario** — `middleware.js` (Routing Middleware de Vercel) pide sesión para todo el sitio salvo `LIBRES`; `api/sesion.js` entra (POST), informa (GET) y sale (DELETE); `api/_sesion.js` tiene los usuarios (variables `EDITOR_USUARIO`, `EDITOR_CLAVE`, `LECTOR_USUARIO`, `LECTOR_CLAVE`), la cookie `medify_sesion` firmada (HMAC, 30 días) y la página Ingresar. Sin ninguna de esas contraseñas, el ingreso queda apagado y el sitio funciona como antes. `vite.config.js` replica el middleware en `npm run dev`. En la página: `sesion` en `useApp()`, nombre y botón Salir en `Layout.jsx`. Sin dependencias nuevas (Web Crypto).
- `api/_reglas.js` — patrones prohibidos (contraseñas, montos); los usan la función y `npm run check`. Si se cambian, correr el check: `pass:true` de los datos es válido.
- `src/lib/secciones.js` — secciones editables desde la página (nombre en el Notion, campos, acciones); lo usan la página y la función.
- `src/lib/material.js` (llamadas a la función y `armar`: contenido base + ediciones + agregados) + `src/components/Aportes.jsx` (`useSeccion`, `<Agregar>`, `<Editable>`, formulario). Cada lista editable pasa su contenido base como `[{ clave: textoOriginal, titulo, texto?, fuente: "tipo" | "modelo" }]`; la `clave` es el texto original, así que si se cambia un texto base en el código, las ediciones hechas sobre el texto viejo dejan de aplicarse.

## Reglas que no se rompen
1. **Nunca copiar contraseñas** del Notion (ni de ningún lado) al código. Si una consulta tiene contraseña: escribir el paso sin ella y marcar `pass:true` (la interfaz avisa que está en Notion). Páginas excluidas por completo: "Contraseña del WiFi" (iRay Mars 1417X), "Contraseñas de acceso" (Pixxgen), "Contraseñas de acceso" (Edan X10), "Contraseña para ingresar a mantenimiento de usuario" (Edan), "Contraseña de Admin" (RWD R420), "Contraseña mantenimiento bmv".
2. **No mencionar precios ni listas de precios** en ninguna parte del sitio.
3. **No inventar especificaciones ni características** de un modelo. Los datos salen del Notion, del Drive o de lo que confirme Medify. Si algo depende del modelo, escribir "confirmá en el manual".
4. Textos en **español rioplatense** (vos), claros y cortos. Todo el equipamiento es **veterinario**.
5. Mantener la identidad visual de medifyargentina.com: turquesa `#2DB5B3`, texto turquesa `#1D7472`, Montserrat (títulos) + Roboto (texto). Usar variables CSS (`--card`, `--ink`, `--tt`, `--tint`, `--line`…) para que el modo oscuro siga funcionando; no usar colores fijos nuevos en fondos o textos.
6. No agregar dependencias nuevas (librerías de UI, routers, CSS-in-JS, etc.) salvo que se pida explícitamente. El stack es React + Vite + ESLint.
7. Mantener los nombres de clases CSS existentes: los estilos dependen de ellos. Textos del contenido como texto plano (React los escapa); para marcar términos del glosario usar `<Gl text={...} />`. `dangerouslySetInnerHTML` solo para los íconos SVG fijos de `IC`.

## Tareas frecuentes
- **Agregar un modelo**: `TEC_ONLY(id, marca, modelo, equipo, chips, nk)` + `i.ic = "<tipo>"` dentro del `ITEMS.push(...)` de su línea en `src/data/datos.js`. `nk` define qué consultas del Notion le corresponden (`{marca:"BMV", m:["s5"]}` = marca exacta del Notion y texto que debe contener el campo Modelo).
- **Carpetas del Drive**: en el objeto `SDL`, `"<id>": [["<tipo>","<nombre visible>","<url>"], ...]`. Tipos: `inst cap man guide ds mant cal trb st med sw wifi gen key obs kit` (un tipo nuevo se agrega en `SDK` de `src/views/tabs/DriveTab.jsx` y en `ORDEN_CARPETAS` y `NOMBRE_CARPETA` de `src/lib/carpetas.js`). `"none"` = sin información (se marca en naranja).
- **Archivos de venta** (pitch .ogg, PDF, video, imagen): el archivo va en `public/media/<id de la ficha>/` (o `public/media/tipo-<tipo>/`), con nombre en minúsculas y sin espacios ni tildes, y se lista en `MEDIA` (`src/data/ventas.js`): `"<id>": [{ titulo, archivo: "/media/…", nota? }]` o `"tipo:<tipo>"`. Se ve en "Para vender" › "Pitch y material de venta". Son públicos para quien tenga el link: nada confidencial.
- **Consultas del Notion**: `FAQ.push({grp:"<tipo de equipo>", marca:"<MARCA como en Notion>", modelo:"<Modelo como en Notion>", t:"<título>", s:["paso 1","paso 2"], url:NP("<id página>"), img?, vid?, pass?, link?:[texto,url], code?})`. Si sirve para responderle al cliente (specs, compatibilidades), agregar el id de la página a `COMF` en `src/data/ventas.js`.
- **Nuevo tipo de equipo**: clave en `GRP` (nombre), en `CAT_OF` (línea, `src/lib/catalogo.js`), ícono en `IC` y guía en `SALES`.
- **Pasar un modelo a "Productos discontinuados"**: agregarle `disc:true` en `datos.js` (conserva su tipo de equipo; ver `src/lib/catalogo.js`).
- **Accesorios de todo un tipo de equipo** (ej. el Chaleco de los digitalizadores): `ACC_TIPO` en `src/data/ventas.js`, `{ t, importante? }`. El link se agrega desde la página.
- **Nueva línea**: entrada en `CATS`, `ORDER_COM` y `ORDER_TEC` (`src/lib/catalogo.js`), en `LINE_POS` (`src/views/Home.jsx`) y variable `--c-<línea>` en el CSS (claro y oscuro).
- **Nueva pantalla**: componente en `src/views/`, clave en `VIEWS` (`src/App.jsx`) y navegar con `go({ view: "<clave>" })`.
- **Guías "Para vender" (`SALES`)**: "Para vender" es la conversación con el cliente; los datos técnicos van en Especificaciones. En `v` (qué destacar) solo beneficios para el cliente: nada de avisos internos ("está en el Drive", "ver la pestaña…"), que ya cubren "Respaldo de Medify" y Documentos. No repetir en una pestaña lo que ya muestra otra.
- **Especificaciones (`com.specs`)**: usar los nombres de `src/lib/fichaTecnica.js` para que el comparador las alinee (un tipo nuevo necesita su lista ahí). Carga en bloque: el usuario baja los PDF del Drive a `fichas-drive/` (no se sube; checklist en `fichas-drive/LEEME.html`) y se cargan solo los datos que figuren en el documento. Si se renombra un dato base, las ediciones hechas sobre el nombre viejo dejan de aplicarse.
- **Orden de los modelos**: `byCatalogOrder` (`src/lib/catalogo.js`) pone primero los ids de `PRIMEROS` (en ese orden) y las fichas pendientes al final; se usa en la lista del tipo, el índice lateral y "Modelo anterior / siguiente". Todas las fichas son "Ficha básica" (`st:"tec"`): no usar `st:"real"` sin datos confirmados por Medify.

## Cómo probar
- `npm install` la primera vez. `npm run dev` abre el sitio en http://localhost:5173 con recarga en vivo.
- Verificar en la consola del navegador que no haya errores, recorrer una ficha en Comercial y en Servicio técnico, el buscador, el índice lateral y el modo oscuro.
- Antes de commitear: `npm run lint`, `npm run check` (busca contraseñas o precios) y `npm run build`.
