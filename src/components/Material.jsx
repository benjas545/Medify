/* Catálogo Medify · material que carga el equipo desde la página (se guarda en el Notion).
   Se muestra al pie de "Para vender" (Comercial) y de "Servicio técnico". */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { ACEPTA, MAX_ARCHIVO, TIPOS, enviarArchivo, enviarMaterial, pesoLegible, recordar } from "../lib/material.js";
import { Ext, Gl } from "./ui.jsx";
import { Vista, tipoDe } from "./MediaVenta.jsx";

function Formulario({ i, area, onClose }) {
  const { material, sumarMaterial, toast } = useApp();
  const tipos = TIPOS[area];
  const [tipo, setTipo] = useState(tipos[0].v);
  const [f, setF] = useState({ titulo: "", texto: "", link: "", autor: recordar.get("nombre"), clave: recordar.get("clave"), web: "" });
  const [err, setErr] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [archivo, setArchivo] = useState(null);
  const t = tipos.find((x) => x.v === tipo);
  const campo = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });

  const enviar = async (e) => {
    e.preventDefault();
    setErr("");
    if (f.titulo.trim().length < 3) return setErr("Escribí un título (al menos 3 letras).");
    if (t.link && !/^https:\/\/\S+$/i.test(f.link.trim())) return setErr("Pegá el link completo (tiene que empezar con https://).");
    if (t.archivo && !archivo) return setErr("Elegí el archivo.");
    if (t.archivo && archivo.size > MAX_ARCHIVO)
      return setErr(`El archivo pesa ${pesoLegible(archivo.size)} y el máximo es 4 MB. Subilo al Drive y cargá el link.`);
    if (t.archivo && f.texto.length > 500) return setErr("Con un archivo, el detalle puede tener hasta 500 caracteres.");
    if (!t.link && !t.archivo && !f.texto.trim()) return setErr(`Completá «${t.texto}».`);
    if (!f.autor.trim()) return setErr("Escribí tu nombre.");
    setEnviando(true);
    const datos = { ...f, equipo: i.id, area, tipo, link: t.link ? f.link : "" };
    const r = t.archivo ? await enviarArchivo(datos, archivo) : await enviarMaterial(datos);
    setEnviando(false);
    if (r.error) return setErr(r.error);
    recordar.set("nombre", f.autor.trim());
    if (f.clave) recordar.set("clave", f.clave);
    if (r.item) sumarMaterial(r.item);
    onClose();
    toast("Material agregado: ya lo ve todo el equipo.");
  };

  return (
    <form className="glform matform" noValidate onSubmit={enviar}>
      <h3>Agregar material para {i.modelo}</h3>
      <div className="gf">
        <label htmlFor="mtipo">Tipo</label>
        <select id="mtipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {tipos.map((x) => (
            <option key={x.v} value={x.v}>
              {x.label}
            </option>
          ))}
        </select>
      </div>
      <div className="gf">
        <label htmlFor="mtit">{t.titulo}</label>
        <input id="mtit" maxLength={140} autoComplete="off" placeholder={t.ph} {...campo("titulo")} />
      </div>
      {t.archivo && (
        <div className="gf">
          <label htmlFor="march">Archivo (hasta 4 MB)</label>
          <input id="march" type="file" accept={ACEPTA} onChange={(e) => setArchivo(e.target.files[0] || null)} />
          <span className="note" style={{ margin: 0 }}>
            {archivo
              ? `${archivo.name} · ${pesoLegible(archivo.size)}${archivo.size > MAX_ARCHIVO ? " (pesa más de 4 MB)" : ""}`
              : "Audio (.ogg, .mp3, .m4a), PDF, imagen o video corto (.mp4). Para videos largos, cargá el link del Drive."}
          </span>
        </div>
      )}
      {t.link && (
        <div className="gf">
          <label htmlFor="mlink">Link</label>
          <input id="mlink" maxLength={500} autoComplete="off" placeholder="https://drive.google.com/…" {...campo("link")} />
        </div>
      )}
      <div className="gf">
        <label htmlFor="mtxt">{t.texto}</label>
        <textarea id="mtxt" maxLength={t.archivo ? 500 : 1500} {...campo("texto")} />
      </div>
      <div className="gf">
        <label htmlFor="mautor">Tu nombre</label>
        <input id="mautor" maxLength={60} autoComplete="name" {...campo("autor")} />
      </div>
      {material.requiereClave && (
        <div className="gf">
          <label htmlFor="mclave">Clave del equipo</label>
          <input id="mclave" type="password" autoComplete="off" {...campo("clave")} />
        </div>
      )}
      {/* Campo trampa para robots: las personas no lo ven */}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" {...campo("web")} />
      <p className="err" role="alert">
        {err}
      </p>
      <div className="gfa">
        <button type="submit" className="btn1" disabled={enviando}>
          {enviando ? (t.archivo ? "Subiendo…" : "Enviando…") : "Enviar"}
        </button>
        <button type="button" className="btn2" onClick={onClose}>
          Cancelar
        </button>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Se publica al instante para todo el equipo. Para corregirlo o sacarlo, se hace desde el Notion. No incluyas contraseñas ni montos de dinero.
      </p>
    </form>
  );
}

function Pieza({ m }) {
  const objecion = m.tipo === "Objeción";
  const arch = m.archivo && m.archivo.url ? m.archivo : null;
  const [, tipoArch, etiqueta] = arch ? tipoDe(arch.nombre) : [];
  return (
    <div className="mati">
      <div className="mt">{arch ? etiqueta : m.tipo}</div>
      {objecion ? (
        <>
          <div className="sp-oq">«{m.titulo}»</div>
          <div className="sp-oa">
            <Gl text={m.texto} />
          </div>
        </>
      ) : (
        <>
          <b>{m.titulo}</b>
          {m.texto && (
            <p>
              <Gl text={m.texto} />
            </p>
          )}
        </>
      )}
      {arch && <Vista url={arch.url} tipo={tipoArch} titulo={m.titulo} />}
      <div className="mf">
        {arch && (
          <Ext className="btn2 drv" href={arch.url}>
            Abrir
          </Ext>
        )}
        {m.link && (
          <Ext className="btn2 drv" href={m.link}>
            Abrir
          </Ext>
        )}
        {m.autor && <span className="note">Cargado por {m.autor}</span>}
      </div>
    </div>
  );
}

export default function Material({ i, area }) {
  const { material } = useApp();
  const [abierto, setAbierto] = useState(false);
  if (material.estado === "off") {
    return import.meta.env.DEV ? (
      <p className="note">La carga de material no está configurada en este entorno (faltan las variables del Notion en .env.local).</p>
    ) : null;
  }
  const lista = material.items.filter((m) => m.equipo === i.id && m.area === area);
  return (
    <div className="box matbox">
      <div className="mhead">
        <div>
          <h3>Material del equipo de {area === "com" ? "Comercial" : "Servicio técnico"}</h3>
          <p className="note" style={{ margin: 0 }}>
            {material.estado === "cargando"
              ? "Cargando…"
              : material.estado === "error"
                ? "No se pudo leer el material del Notion."
                : lista.length
                  ? `${lista.length} ${lista.length === 1 ? "aporte publicado" : "aportes publicados"}.`
                  : "Todavía no hay material cargado para este equipo."}
          </p>
        </div>
        {!abierto && material.estado !== "cargando" && (
          <button className="btn2" onClick={() => setAbierto(true)}>
            + Agregar material
          </button>
        )}
      </div>
      {abierto && <Formulario i={i} area={area} onClose={() => setAbierto(false)} />}
      {lista.length > 0 && (
        <div className="matl">
          {lista.map((m) => (
            <Pieza key={m.id} m={m} />
          ))}
        </div>
      )}
    </div>
  );
}
