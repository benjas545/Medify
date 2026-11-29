/* Catálogo Medify · glosario: términos base + términos que agrega cada usuario en su navegador */
import { useRef, useState } from "react";
import { useApp } from "../store.jsx";
import { HOME, norm } from "../lib/catalogo.js";
import { PageNav } from "../components/Layout.jsx";

function AddForm({ onClose }) {
  const { addTerm, toast } = useApp();
  const [t, setT] = useState("");
  const [d, setD] = useState("");
  const [err, setErr] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const tt = t.trim(), dd = d.trim();
    if (!tt || !dd) return setErr("Completá el término y su significado.");
    const r = addTerm(tt, dd);
    if (r.error) return setErr(r.error);
    onClose();
    toast(r.saved ? "Término agregado" : "Término agregado hasta que recargues la página (este navegador no permite guardarlo)");
  };
  return (
    <form className="glform" noValidate onSubmit={submit}>
      <h3>Nuevo término</h3>
      <div className="gf">
        <label htmlFor="gt">Término</label>
        <input id="gt" maxLength={40} autoComplete="off" placeholder="Ej.: Grilla antidifusora" autoFocus value={t} onChange={(e) => setT(e.target.value)} />
      </div>
      <div className="gf">
        <label htmlFor="gd">Qué significa</label>
        <textarea id="gd" maxLength={400} placeholder="Explicalo en una o dos oraciones simples, como se lo dirías a un cliente." value={d} onChange={(e) => setD(e.target.value)} />
      </div>
      <p className="err" role="alert">
        {err}
      </p>
      <div className="gfa">
        <button type="submit" className="btn1">
          Guardar término
        </button>
        <button type="button" className="btn2" onClick={onClose}>
          Cancelar
        </button>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Se guarda en este navegador y aparece marcado como "Agregado por vos". Para que lo vean todos, usá "Compartir mis términos" y pasáselo a quien mantiene el catálogo.
      </p>
    </form>
  );
}

function Share() {
  const { userTerms } = useApp();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const area = useRef(null);
  /* Formato listo para pegar en GLOSS_BASE (src/lib/glosario.js) */
  const text = userTerms.map((g) => " " + JSON.stringify([g[0], g[1]]) + ",").join("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMsg("Copiado.");
    } catch {
      area.current.select();
      setMsg("Texto seleccionado: copialo con Ctrl+C.");
    }
  };
  return (
    <>
      <div className="glshare">
        <div>
          <b>Tus términos: {userTerms.length}</b>
          <p className="note" style={{ margin: "2px 0 0" }}>
            Solo los ves vos hasta que se sumen al archivo del catálogo.
          </p>
        </div>
        <button className="btn2" onClick={() => setOpen(!open)}>
          Compartir mis términos
        </button>
      </div>
      {open && (
        <div className="glexp">
          <p className="note" style={{ margin: "0 0 6px" }}>
            Copiá este texto y mandáselo a quien mantiene el catálogo: lo pega en la lista del glosario del archivo.
          </p>
          <textarea readOnly ref={area} value={text} />
          <button className="btn2" onClick={copy}>
            Copiar
          </button>{" "}
          <span className="note">{msg}</span>
        </div>
      )}
    </>
  );
}

export default function Glossary() {
  const { gloss, userTerms, removeTerm, toast } = useApp();
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState("");
  const w = norm(q);
  const list = gloss.filter((g) => !w || norm(g[0] + " " + g[1]).includes(w)).sort((a, b) => a[0].localeCompare(b[0], "es", { sensitivity: "base" }));

  return (
    <>
      <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], ["Glosario", null]]} />
      <div className="glhead">
        <div>
          <h1 className="ttl" style={{ margin: 0 }}>
            Glosario
          </h1>
          <p className="note" style={{ margin: "4px 0 0" }}>
            Los términos técnicos de las fichas, en palabras simples. Los que aparecen subrayados en las fichas se pueden tocar.
          </p>
        </div>
        <button className="btn1" onClick={() => setAdding(true)}>
          + Agregar término
        </button>
      </div>
      {adding && <AddForm onClose={() => setAdding(false)} />}
      {userTerms.length > 0 && <Share />}
      <input className="gsearch" type="search" placeholder="Filtrar términos" aria-label="Filtrar términos" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="glist">
        {list.length ? (
          list.map((g) => (
            <div className={"gitem" + (g[2] ? " mine" : "")} key={g[0]}>
              <div className="gtop">
                <b>{g[0]}</b>
                {g[2] ? <span className="mtag">Agregado por vos</span> : null}
              </div>
              <p>{g[1]}</p>
              {g[2] ? (
                <button
                  className="lnk"
                  onClick={() => {
                    removeTerm(g[0]);
                    toast("Término eliminado");
                  }}
                >
                  Eliminar
                </button>
              ) : null}
            </div>
          ))
        ) : (
          <p className="note">No hay términos con esa palabra.</p>
        )}
      </div>
    </>
  );
}
