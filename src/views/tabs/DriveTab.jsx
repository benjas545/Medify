/* Catálogo Medify · pestaña "Servicio técnico" (y "Documentos" en Comercial): carpetas del Drive,
   más los links y archivos que agregó el equipo desde la ficha */
import { Ext, NoteBox } from "../../components/ui.jsx";
import { Agregar, Editable, useSeccion } from "../../components/Aportes.jsx";
import { Vista, tipoDe } from "../../components/MediaVenta.jsx";

/* Tipo de carpeta → [descripción, ícono SVG]. Orden de las tarjetas = orden de ORDER. */
const SDK = {
  inst: ["Carpeta de instalación del equipo.", <path d="M4 17h12M10 3v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />],
  cap: ["Material de capacitación del equipo.", <path d="M2 7l8-4 8 4-8 4-8-4zm3 2v4c0 1.5 2.2 3 5 3s5-1.5 5-3V9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />],
  man: ["Manual del proveedor.", <path d="M4 3h9l3 3v11H4zM13 3v3h3M7 10h6M7 13h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />],
  st: ["Información técnica del equipo.", <path d="M12.5 3.5a3.5 3.5 0 0 0-3.3 4.7L3.5 13.9l2.6 2.6 5.7-5.7a3.5 3.5 0 0 0 4.7-3.3l-2 2-2.2-.6-.6-2.2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  med: ["Medidas del pie del equipo.", <path d="M2 13l11-11 5 5-11 11zM5 10l2 2M8 7l2 2M11 4l2 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  sw: ["Software del equipo.", <path d="M2 4h16v10H2zM7 18h6M10 14v4M6 8l2 2-2 2M10 12h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />],
  guide: ["Guía de uso rápido del equipo.", <path d="M4 3h12v14H4zM7 7h6M7 10h6M7 13h3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />],
  key: ["Procedimiento de clave o activación del equipo.", <path d="M12.5 3a4.5 4.5 0 1 1-3.9 6.7L3 15.3V17h3v-2h2v-2h1.3l.4-.4A4.5 4.5 0 0 1 12.5 3zm1 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />],
  obs: ["Material sobre medidas obstétricas.", <path d="M3 15l12-12 2 2-12 12zM6 12l1.5 1.5M9 9l1.5 1.5M12 6l1.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  wifi: [
    "Condiciones de red Wi-Fi para el equipo.",
    <>
      <path d="M2.5 7.5a11 11 0 0 1 15 0M5 10.5a7 7 0 0 1 10 0M7.5 13.5a3.2 3.2 0 0 1 5 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="10" cy="16.3" r="1.2" fill="currentColor" />
    </>,
  ],
  mant: ["Guía de mantenimiento del equipo.", <path d="M4 16l6-6M12.5 3.5a3.5 3.5 0 0 0-3.3 4.7L3.5 13.9l2.6 2.6 5.7-5.7a3.5 3.5 0 0 0 4.7-3.3l-2 2-2.2-.6-.6-2.2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />],
  trb: [
    "Problemas conocidos y cómo resolverlos.",
    <>
      <path d="M10 2.5l8 14H2z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M10 8v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="14.4" r="1" fill="currentColor" />
    </>,
  ],
  cal: [
    "Procedimiento de calibración del equipo.",
    <>
      <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 1v3M10 16v3M1 10h3M16 10h3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>,
  ],
  ds: ["Hoja de datos técnicos del equipo.", <path d="M4 3h12v14H4zM7 7h6M7 10h6M7 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  kit: ["Kit de instrumentación de las máquinas de anestesia RWD.", <path d="M3 7h14v9H3zM7 7V4h6v3M3 11h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  gen: ["Toda la información de este equipo está en una sola carpeta.", <path d="M2 5a1 1 0 0 1 1-1h4.5l1.8 2H17a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />],
};
const ORDER = "inst cap man guide ds mant cal trb st med sw wifi gen key obs kit".split(" ");

/* Tarjeta de algo que agregó el equipo (link o archivo), editable desde la ficha */
function TarjetaEquipo({ e, i }) {
  const arch = e.archivo && e.archivo.url ? e.archivo : null;
  const [, tipo] = arch ? tipoDe(arch.nombre) : [null, "link"];
  return (
    <div className="box sdcard">
      <Editable seccion="carpetas" i={i} e={e}>
        <div className="sdh">
          <span className="sdi">
            <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
              {SDK.gen[1]}
            </svg>
          </span>
          <h3>{e.titulo}</h3>
        </div>
        <p className="note">{e.texto || (arch ? "Archivo cargado por el equipo." : "Link cargado por el equipo.")}</p>
        {arch && <Vista url={arch.url} tipo={tipo} titulo={e.titulo} />}
        <div className="sdf">
          <Ext className="btn2 drv" href={arch ? arch.url : e.link}>
            {arch ? "Abrir" : "Abrir link"}
          </Ext>
        </div>
      </Editable>
    </div>
  );
}

/* comercial: en la pestaña Documentos de Comercial no se muestran las carpetas que faltan (solo lo que se puede abrir o mandar) */
export default function DriveTab({ i, comercial = false }) {
  const tec = i.tec;
  const { lista } = useSeccion("carpetas", i, []);
  const L = tec.sdNone ? [] : tec.sd || [];
  const has = (k) => L.some((x) => x[0] === k);
  /* Las carpetas estándar que faltan se muestran en gris, salvo que haya una carpeta general o de servicio técnico */
  const miss = comercial || !L.length || has("gen") || has("st") ? [] : [["inst", "Instalación"], ["cap", "Capacitación"], ["man", "Manual"]].filter((x) => !has(x[0]));
  const all = [...L.map((x) => [...x, true]), ...miss.map((x) => [x[0], x[1], "", false])].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]));
  const total = all.length + lista.length;
  return (
    <>
      {!total &&
        (tec.sdNone ? (
          <NoteBox title="Sin información en el Drive">Por ahora no hay carpetas de instalación, capacitación ni manual para este modelo.</NoteBox>
        ) : (
          <NoteBox title="Links pendientes">Todavía no se cargaron las carpetas del Drive de este equipo.</NoteBox>
        ))}
      {total > 0 && (
        <div className={"sdgrid n" + Math.min(total, 3)}>
          {all.map(([k, n, u, ok], idx) => {
            let [d, svg] = SDK[k] || SDK.gen;
            if (k === "gen" && all.length > 1) d = "Información general del equipo.";
            return (
              <div className={"box sdcard" + (ok ? "" : " off")} key={idx}>
                <div className="sdh">
                  <span className="sdi">
                    <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
                      {svg}
                    </svg>
                  </span>
                  <h3>{n}</h3>
                </div>
                <p className="note">{ok ? d : "No hay carpeta de este tipo en el Drive."}</p>
                <div className="sdf">
                  {ok ? (
                    <Ext className="btn2 drv" href={u}>
                      Abrir en el Drive
                    </Ext>
                  ) : (
                    <span className="noinfo">Sin información</span>
                  )}
                </div>
              </div>
            );
          })}
          {lista.map((e) => (
            <TarjetaEquipo key={e.clave} e={e} i={i} />
          ))}
        </div>
      )}
      <Agregar seccion="carpetas" i={i} texto="+ Agregar carpeta, link o archivo" />
    </>
  );
}
