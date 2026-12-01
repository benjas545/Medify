/* Catálogo Medify · archivos de venta guardados en el catálogo (public/media/): pitch en audio, folletos, videos…
   Se escuchan o se ven ahí mismo, y se pueden descargar para mandárselos al cliente. Lista en MEDIA (src/data/ventas.js). */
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

function Pieza({ m }) {
  const [, tipo, etiqueta] = tipoDe(m.archivo);
  return (
    <div className={"medi medi-" + tipo}>
      <div className="mt">{etiqueta}</div>
      <b>{m.titulo}</b>
      {m.nota && <p>{m.nota}</p>}
      <Vista url={m.archivo} tipo={tipo} titulo={m.titulo} />
      <div className="mf">
        {(tipo === "pdf" || tipo === "img") && (
          <Ext className="btn2 drv" href={m.archivo}>
            Abrir
          </Ext>
        )}
        <a className="btn2" href={m.archivo} download={nombre(m.archivo)}>
          Descargar
        </a>
      </div>
    </div>
  );
}

export default function MediaVenta({ list }) {
  if (!list.length) return null;
  return (
    <div className="box mediabox">
      <h3>Pitch y material de venta</h3>
      <p className="note" style={{ margin: 0 }}>
        Escuchalo antes de la reunión o descargalo para mandárselo al cliente.
      </p>
      <div className="medl">
        {list.map((m) => (
          <Pieza key={m.archivo} m={m} />
        ))}
      </div>
    </div>
  );
}
