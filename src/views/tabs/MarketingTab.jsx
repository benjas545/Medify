/* Catálogo Medify · pestaña "Marketing" (Comercial): fotos y videos del equipo para redes, publicaciones y presentaciones.
   Todo lo carga el equipo desde la página (sección "marketing" del Notion, ver src/lib/secciones.js):
   - Fotos y videos cortos de hasta 4 MB como archivo (las fotos más pesadas se achican solas antes de subirlas).
   - Videos largos como link: los de YouTube y los archivos del Drive se ven ahí mismo; el resto, con un botón.
   Los videos del Drive se ven solo con una cuenta que tenga acceso a ese archivo (la de Medify). */
import { useApp } from "../../store.jsx";
import { Agregar, Editable, useSeccion } from "../../components/Aportes.jsx";
import { Vista, tipoDe } from "../../components/MediaVenta.jsx";
import { Ext, NoteBox } from "../../components/ui.jsx";

/* Link → reproductor para incrustar (YouTube o archivo del Drive), o null */
export function embedDe(link) {
  const u = String(link || "");
  const yt = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { url: `https://www.youtube-nocookie.com/embed/${yt[1]}`, de: "YouTube" };
  const dr = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,})/);
  if (dr) return { url: `https://drive.google.com/file/d/${dr[1]}/preview`, de: "Drive" };
  return null;
}

function Pieza({ e, i }) {
  const subido = e.archivo && e.archivo.url ? e.archivo : null;
  const [, tipo, etiqueta] = subido ? tipoDe(subido.nombre) : [null, "link", "Link"];
  const embed = !subido && embedDe(e.link);
  return (
    <figure className={"mkt mkt-" + (embed ? "video" : tipo)}>
      <div className="mkt-v">
        {subido && (tipo === "img" || tipo === "video") ? (
          tipo === "img" ? (
            <a href={subido.url} target="_blank" rel="noopener noreferrer" title="Ver la foto en tamaño completo">
              <Vista url={subido.url} tipo="img" titulo={e.titulo} />
            </a>
          ) : (
            <Vista url={subido.url} tipo="video" titulo={e.titulo} />
          )
        ) : embed ? (
          <iframe src={embed.url} title={e.titulo} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <div className="mkt-ph" aria-hidden="true">
            {etiqueta}
          </div>
        )}
      </div>
      <figcaption>
        <Editable seccion="marketing" i={i} e={e}>
          <b>{e.titulo}</b>
          {e.texto && <p>{e.texto}</p>}
          <span className="mkt-f">
            {subido && (
              <Ext className="lnk" href={subido.url}>
                {tipo === "img" ? "Abrir la foto" : "Abrir el archivo"}
              </Ext>
            )}
            {!subido && e.link && <Ext className="lnk" href={e.link}>{embed ? `Abrir en ${embed.de}` : "Abrir el link"}</Ext>}
          </span>
        </Editable>
      </figcaption>
    </figure>
  );
}

export default function MarketingTab({ i }) {
  const { material } = useApp();
  const { lista, activo } = useSeccion("marketing", i, []);
  const fotos = lista.filter((e) => e.archivo?.url && tipoDe(e.archivo.nombre)[1] === "img").length;
  return (
    <div className="box mktbox">
      <h3>Marketing</h3>
      {lista.length > 0 ? (
        <p className="note" style={{ margin: 0 }}>
          Fotos y videos del equipo para redes, publicaciones y presentaciones{fotos ? ". Tocá una foto para verla en tamaño completo" : ""}.
        </p>
      ) : activo && material.editor ? (
        <p className="note" style={{ margin: 0 }}>
          Todavía no hay fotos ni videos de este equipo. Subí fotos o videos cortos (hasta 4 MB), o pegá el link del Drive o de YouTube de los videos más largos.
        </p>
      ) : (
        <NoteBox>Todavía no hay fotos ni videos cargados para este equipo.</NoteBox>
      )}
      {lista.length > 0 && (
        <div className="mktl">
          {lista.map((e) => (
            <Pieza key={e.clave} e={e} i={i} />
          ))}
        </div>
      )}
      <Agregar seccion="marketing" i={i} texto="+ Agregar foto, video o link" />
    </div>
  );
}
