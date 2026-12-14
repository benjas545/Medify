/* Catálogo Medify · agregar, editar y borrar desde la propia ficha (se guarda en el Notion).
   - useSeccion: arma la lista de una sección (contenido base + lo que cambió o agregó el equipo).
   - <Agregar>: botón "+ Agregar" al pie de la sección.
   - <Editable>: muestra un ítem con sus botones ✎ (editar) y ✕ (borrar), y la marca de quién lo cargó.
   Sin la integración del Notion configurada, todo se ve igual que antes y no aparecen los botones.
   Con el ingreso con usuario activo, los botones solo los ve el usuario editor (material.editor, en store.jsx).
   Sin ingreso, si la función pide clave (MATERIAL_CLAVE), solo aparecen en los navegadores que abrieron
   el link privado para editar (…/#equipo=<clave>; ver claveDelLink en lib/material.js). */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { GRP } from "../lib/catalogo.js";
import { SECCIONES, accionesDe } from "../lib/secciones.js";
import { ACEPTA, MAX_ARCHIVO, achicarImagen, armar, enviar, enviarArchivo, modificar, pesoLegible, recordar } from "../lib/material.js";

export function useSeccion(seccion, i, base) {
  const { material } = useApp();
  const activo = material.estado === "ok";
  const lista = activo ? armar(material.items, { seccion, ficha: i, base }) : base.map((b) => ({ ...b, origen: "base" }));
  return { lista, activo };
}

const tipoPlural = (i) => (GRP[i.ic] || "equipos").toLowerCase();

/* Quién lo cargó o lo editó (solo para lo que no es contenido base) */
export function Marca({ e }) {
  if (e.origen === "equipo")
    return (
      <span className="por">
        · {e.autor || "equipo"}
        {e.alcance === "tipo" ? " · para todo el tipo" : e.alcance === "todos" ? " · para todos los equipos" : ""}
      </span>
    );
  if (e.editado) return <span className="por">editado · {e.editado}</span>;
  return null;
}

export function Agregar({ seccion, i, texto = "+ Agregar" }) {
  const { material } = useApp();
  const [abierto, setAbierto] = useState(false);
  if (!material.editor || !accionesDe(seccion).includes("agregar")) return null;
  if (abierto) return <FormAporte seccion={seccion} i={i} modo="agregar" onClose={() => setAbierto(false)} />;
  return (
    <button type="button" className="addb" onClick={() => setAbierto(true)}>
      {texto}
    </button>
  );
}

export function Editable({ seccion, i, e, children }) {
  const { material } = useApp();
  const [modo, setModo] = useState(null);
  if (modo) return <FormAporte seccion={seccion} i={i} modo={modo} e={e} onClose={() => setModo(null)} />;
  const acciones = accionesDe(seccion);
  return (
    <>
      {children}
      <Marca e={e} />
      {material.editor && (
        <span className="acts">
          {acciones.includes("editar") && (
            <button type="button" className="act" title="Editar" aria-label="Editar" onClick={() => setModo("editar")}>
              ✎
            </button>
          )}
          {acciones.includes("borrar") && (
            <button type="button" className="act" title="Borrar" aria-label="Borrar" onClick={() => setModo("borrar")}>
              ✕
            </button>
          )}
        </span>
      )}
    </>
  );
}

/* Formulario para agregar, editar o borrar. e = el ítem (para editar o borrar). */
export function FormAporte({ seccion, i, modo, e, onClose }) {
  const { sumarMaterial, cambiarMaterial, quitarMaterial, perderClave, toast } = useApp();
  const cfg = SECCIONES[seccion];
  const delEquipo = e && e.origen === "equipo";
  const [f, setF] = useState({
    titulo: e ? e.titulo || "" : "",
    texto: e ? e.texto || "" : "",
    link: e ? e.link || "" : "",
    autor: recordar.get("nombre"),
    web: "",
  });
  const [alcance, setAlcance] = useState(e && e.fuente === "tipo" ? "tipo" : "modelo");
  const [fuente, setFuente] = useState("link"); // link | archivo (solo al agregar en material o carpetas)
  const [archivo, setArchivo] = useState(null);
  const [err, setErr] = useState("");
  const [enviando, setEnviando] = useState(false);
  const campo = (k) => ({ value: f[k], onChange: (ev) => setF({ ...f, [k]: ev.target.value }) });
  const conArchivo = modo === "agregar" && cfg.fuente && fuente === "archivo";
  const mostrarLink = (cfg.fuente || cfg.link) && !conArchivo && !(e && e.archivo) && !(e && e.archivoLocal);

  const guardar = async (ev) => {
    ev.preventDefault();
    setErr("");
    if (!f.autor.trim()) return setErr("Escribí tu nombre.");
    if (modo !== "borrar") {
      if (f.titulo.trim().length < 3) return setErr(`Completá «${cfg.titulo.label}».`);
      if (cfg.texto && !cfg.texto.opcional && !f.texto.trim()) return setErr(`Completá «${cfg.texto.label}».`);
      if (cfg.fuente && mostrarLink && modo === "agregar" && !f.link.trim()) return setErr("Pegá el link.");
      if (f.link.trim() && !/^https:\/\/\S+$/i.test(f.link.trim())) return setErr("El link tiene que empezar con https://");
      if (conArchivo && !archivo) return setErr("Elegí el archivo.");
      if (conArchivo && archivo.size > MAX_ARCHIVO) return setErr(`El archivo pesa ${pesoLegible(archivo.size)} y el máximo es 4 MB. Subilo al Drive y cargá el link.`);
    }
    setEnviando(true);
    const comun = { autor: f.autor, clave: recordar.get("clave"), web: f.web };
    const contenido = { titulo: f.titulo, texto: cfg.texto ? f.texto : "", link: mostrarLink ? f.link : "" };
    let r;
    if (delEquipo) r = await modificar(e.id, { ...comun, accion: modo, ...(modo === "editar" ? contenido : {}) });
    else {
      const datos = { ...comun, equipo: i.id, seccion, accion: modo, alcance, ...(modo === "agregar" ? {} : { original: e.clave }), ...(modo === "borrar" ? {} : contenido) };
      r = conArchivo ? await enviarArchivo(datos, archivo) : await enviar(datos);
    }
    setEnviando(false);
    if (r.claveMal) {
      perderClave();
      onClose();
      return toast(r.error);
    }
    if (r.sesionVencida) {
      toast(r.error);
      return setTimeout(() => window.location.reload(), 1500); // vuelve a la página de ingreso
    }
    if (r.error) return setErr(r.error);
    recordar.set("nombre", f.autor.trim());
    if (delEquipo && modo === "borrar") quitarMaterial(e.id);
    else if (delEquipo) cambiarMaterial(r.item);
    else if (r.item) sumarMaterial(r.item);
    onClose();
    toast(modo === "borrar" ? "Listo: se sacó para todo el equipo." : modo === "editar" ? "Cambio guardado: ya lo ve todo el equipo." : "Agregado: ya lo ve todo el equipo.");
  };

  const titulo = modo === "agregar" ? `Agregar en «${cfg.nombre}»` : modo === "editar" ? "Editar" : "Borrar";
  return (
    <form className="glform aform" noValidate onSubmit={guardar}>
      <b className="aform-t">{titulo}</b>
      {modo === "borrar" ? (
        <p className="aform-q">
          Vas a sacar: «{e.titulo}»{e.texto && cfg.texto ? ` — ${e.texto.slice(0, 120)}${e.texto.length > 120 ? "…" : ""}` : ""}
        </p>
      ) : (
        <>
          <div className="gf">
            <label>{cfg.titulo.label}</label>
            {cfg.titulo.largo ? (
              <textarea maxLength={cfg.titulo.max} placeholder={cfg.titulo.ph} {...campo("titulo")} />
            ) : (
              <input maxLength={cfg.titulo.max} placeholder={cfg.titulo.ph} autoComplete="off" {...campo("titulo")} />
            )}
          </div>
          {cfg.texto && (
            <div className="gf">
              <label>{cfg.texto.label}</label>
              <textarea maxLength={cfg.texto.max} {...campo("texto")} />
            </div>
          )}
          {modo === "agregar" && cfg.fuente && (
            <div className="gf">
              <label>Qué vas a cargar</label>
              <div className="aopts">
                <label>
                  <input type="radio" checked={fuente === "link"} onChange={() => setFuente("link")} /> Un link (Drive, YouTube…)
                </label>
                <label>
                  <input type="radio" checked={fuente === "archivo"} onChange={() => setFuente("archivo")} /> Un archivo (hasta 4 MB)
                </label>
              </div>
            </div>
          )}
          {mostrarLink && (
            <div className="gf">
              <label>{cfg.fuente ? "Link" : "Link (opcional)"}</label>
              <input maxLength={500} placeholder="https://drive.google.com/…" autoComplete="off" {...campo("link")} />
            </div>
          )}
          {conArchivo && (
            <div className="gf">
              <label>Archivo</label>
              <input type="file" accept={seccion === "marketing" ? "image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,.mov" : ACEPTA} onChange={async (ev) => setArchivo(await achicarImagen(ev.target.files[0] || null))} />
              <span className="note" style={{ margin: 0 }}>
                {archivo
                  ? `${archivo.name} · ${pesoLegible(archivo.size)}${archivo.size > MAX_ARCHIVO ? " (pesa más de 4 MB)" : ""}`
                  : seccion === "marketing"
                    ? "Foto (las grandes se achican solas) o video corto de hasta 4 MB. Para videos más largos, cargá el link del Drive o de YouTube."
                    : "Audio (.ogg, .mp3, .m4a), PDF, imagen o video corto (.mp4). Para videos largos, cargá el link del Drive."}
              </span>
            </div>
          )}
        </>
      )}
      {!delEquipo && (
        <div className="gf">
          <label>{modo === "agregar" ? "Para quién" : "Dónde aplica el cambio"}</label>
          <div className="aopts">
            <label>
              <input type="radio" checked={alcance === "modelo"} onChange={() => setAlcance("modelo")} /> Solo para {i.marca === "Marca a confirmar" ? "" : i.marca + " "}
              {i.modelo}
            </label>
            <label>
              <input type="radio" checked={alcance === "tipo"} onChange={() => setAlcance("tipo")} /> Para todos los {tipoPlural(i)}
            </label>
          </div>
        </div>
      )}
      <div className="arow">
        <div className="gf">
          <label>Tu nombre</label>
          <input maxLength={60} autoComplete="name" {...campo("autor")} />
        </div>
      </div>
      {/* Campo trampa para robots: las personas no lo ven */}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" {...campo("web")} />
      <p className="err" role="alert">
        {err}
      </p>
      <div className="gfa">
        <button type="submit" className={modo === "borrar" ? "btn1 danger" : "btn1"} disabled={enviando}>
          {enviando ? (conArchivo ? "Subiendo…" : "Guardando…") : modo === "borrar" ? "Sacar" : "Guardar"}
        </button>
        <button type="button" className="btn2" onClick={onClose}>
          Cancelar
        </button>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Se publica al instante para todo el equipo. Para deshacerlo, se hace desde el Notion. No incluyas contraseñas ni montos de dinero.
      </p>
    </form>
  );
}
