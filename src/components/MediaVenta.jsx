/* Catálogo Medify · "Pitch y material de venta": audios, folletos, videos y links para vender.
   Base: archivos guardados en el catálogo (public/media/, lista MEDIA en src/data/ventas.js).
   El equipo puede sumar links o archivos (se guardan en el Notion) y editar o sacar cualquiera desde la ficha.
   Se escuchan o se ven ahí mismo, y los del catálogo se pueden descargar para mandárselos al cliente. */
import { MEDIA, mediaDe } from "../data/ventas.js";
import { Agregar, Editable, useSeccion } from "./Aportes.jsx";
import { Ext } from "./ui.jsx";

const TIPO = [
  [/\.(ogg|oga|opus|mp3|m4a|aac|wav)$/i, "audio", "Audio"],
  [/\.(mp4|webm|mov)$/i, "video", "Video"],
  [/\.pdf$/i, "pdf", "PDF"],
  [/\.(jpe?g|png|webp|gif|svg)$/i, "img", "Imagen"],
];
export const tipoDe = (archivo) => TIPO.find(([rx]) => rx.test(archivo)) || [null, "otro", "Archivo"];
const nombre = (archivo) => decodeURIComponent(archivo.split("/").pop());

/* Reproductor o vista previa según el tipo de archivo (audio, video, imagen). PDF y otros: solo botones. */
export function Vista({ url, tipo, titulo }) {
  if (tipo === "audio") return <audio controls preload="metadata" src={url} />;
  if (tipo === "video") return <video controls preload="metadata" src={url} />;
  if (tipo === "img") return <img src={url} alt={titulo} loading="lazy" />;
  return null;
}

/* Un ítem: archivo del catálogo (archivoLocal), archivo subido al Notion (archivo) o link */
function Pieza({ e, i }) {
  const local = e.archivoLocal || null;
  const subido = e.archivo && e.archivo.url ? e.archivo : null;
  const url = local || subido?.url || "";
  const [, tipo, etiqueta] = url ? tipoDe(local || subido.nombre) : [null, "link", "Link"];
  return (
    <div className={"medi medi-" + tipo}>
      <Editable seccion="media" i={i} e={e}>
        <div className="mt">{etiqueta}</div>
        <b>{e.titulo}</b>
        {e.texto && <p>{e.texto}</p>}
        {url && <Vista url={url} tipo={tipo} titulo={e.titulo} />}
        <div className="mf">
          {(tipo === "pdf" || tipo === "img" || (subido && tipo === "otro")) && (
            <Ext className="btn2 drv" href={url}>
              Abrir
            </Ext>
          )}
          {local && (
            <a className="btn2" href={local} download={nombre(local)}>
              Descargar
            </a>
          )}
          {!url && e.link && (
            <Ext className="btn2 drv" href={e.link}>
              Abrir
            </Ext>
          )}
        </div>
      </Editable>
    </div>
  );
}

export default function MediaVenta({ i }) {
  const deTipo = new Set((MEDIA["tipo:" + i.ic] || []).map((m) => m.archivo));
  const base = mediaDe(i).map((m) => ({ clave: m.archivo, titulo: m.titulo, texto: m.nota || "", archivoLocal: m.archivo, fuente: deTipo.has(m.archivo) ? "tipo" : "modelo" }));
  const { lista, activo } = useSeccion("media", i, base);
  if (!lista.length && !activo) return null;
  return (
    <div className="box mediabox">
      <h3>Pitch y material de venta</h3>
      <p className="note" style={{ margin: 0 }}>
        {lista.length ? "Escuchalo antes de la reunión o mandáselo al cliente." : "Todavía no hay material para este equipo: sumá links del Drive, audios o folletos."}
      </p>
      {lista.length > 0 && (
        <div className="medl">
          {lista.map((e) => (
            <Pieza key={e.clave} e={e} i={i} />
          ))}
        </div>
      )}
      <Agregar seccion="media" i={i} texto="+ Agregar link o archivo" />
    </div>
  );
}
