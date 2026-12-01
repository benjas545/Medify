/* Catálogo Medify · material que carga el equipo desde la página (se guarda en el Notion).
   Se muestra al pie de "Para vender" (Comercial) y de "Servicio técnico". */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { TIPOS, enviarMaterial, recordar } from "../lib/material.js";
import { Ext, Gl } from "./ui.jsx";

function Formulario({ i, area, onClose }) {
  const { material, sumarMaterial, toast } = useApp();
  const tipos = TIPOS[area];
  const [tipo, setTipo] = useState(tipos[0].v);
  const [f, setF] = useState({ titulo: "", texto: "", link: "", autor: recordar.get("nombre"), clave: recordar.get("clave"), web: "" });
  const [err, setErr] = useState("");
  const [enviando, setEnviando] = useState(false);
  const t = tipos.find((x) => x.v === tipo);
  const campo = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });

  const enviar = async (e) => {
    e.preventDefault();
    setErr("");
    if (f.titulo.trim().length < 3) return setErr("Escribí un título (al menos 3 letras).");
    if (t.link && !/^https:\/\/\S+$/i.test(f.link.trim())) return setErr("Pegá el link completo (tiene que empezar con https://).");
    if (!t.link && !f.texto.trim()) return setErr(`Completá «${t.texto}».`);
    if (!f.autor.trim()) return setErr("Escribí tu nombre.");
    setEnviando(true);
    const r = await enviarMaterial({ ...f, equipo: i.id, area, tipo, link: t.link ? f.link : "" });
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
      {t.link && (
        <div className="gf">
          <label htmlFor="mlink">Link</label>
          <input id="mlink" maxLength={500} autoComplete="off" placeholder="https://drive.google.com/…" {...campo("link")} />
        </div>
      )}
      <div className="gf">
        <label htmlFor="mtxt">{t.texto}</label>
        <textarea id="mtxt" maxLength={1500} {...campo("texto")} />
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
          {enviando ? "Enviando…" : "Enviar"}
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
  return (
    <div className="mati">
      <div className="mt">{m.tipo === "Link" ? "Link" : m.tipo}</div>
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
      <div className="mf">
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
