/* Catálogo Medify · pestaña "Procesos" (Comercial y Servicio técnico): flujos de bloques con una breve explicación.
   Cada área tiene los suyos (secciones procesosCom y procesosTec). Un proceso puede ser de este modelo, de todo el
   tipo de equipo o de todos los equipos, y es de Ingreso (in), Egreso (out) u Otro. Formato: src/lib/procesos.js.
   Los carga y los corrige el usuario editor desde acá; se guardan en el Notion "Material del catálogo - Medify". */
import { useState } from "react";
import { useApp } from "../../store.jsx";
import { GRP } from "../../lib/catalogo.js";
import { SECCIONES } from "../../lib/secciones.js";
import { MAX_BLOQUES, MAX_EXPLICACION, MAX_TITULO_BLOQUE, TIPOS_PROCESO, escribirProceso, leerProceso, tipoProceso } from "../../lib/procesos.js";
import { enviar, modificar, recordar } from "../../lib/material.js";
import { FormAporte, Marca, useSeccion } from "../../components/Aportes.jsx";
import { NoteBox } from "../../components/ui.jsx";

const seccionDe = (area) => (area === "tec" ? "procesosTec" : "procesosCom");
const ALCANCE = { modelo: "Este modelo", tipo: "Todo el tipo", todos: "Todos los equipos" };

/* El flujo: bloques numerados unidos por flechas (en fila en la computadora, en columna en el celular) */
function Flujo({ bloques }) {
  return (
    <ol className="flujo">
      {bloques.map((b, k) => (
        <li className="flb" key={k}>
          <span className="flb-n">{k + 1}</span>
          <b>{b.titulo}</b>
          {b.texto && <p>{b.texto}</p>}
        </li>
      ))}
    </ol>
  );
}

function Proceso({ e, i, seccion }) {
  const { material } = useApp();
  const [modo, setModo] = useState(null);
  const p = leerProceso(e.texto);
  const t = tipoProceso(p.tipo);
  if (modo === "editar") return <FormProceso i={i} seccion={seccion} e={e} onClose={() => setModo(null)} />;
  if (modo === "borrar") return <FormAporte seccion={seccion} i={i} modo="borrar" e={e} onClose={() => setModo(null)} />;
  return (
    <article className={"proc proc-" + p.tipo}>
      <header className="proc-h">
        {t.corto && <span className={"proc-t proc-t-" + p.tipo}>{t.corto}</span>}
        <h4>{e.titulo}</h4>
        <span className="proc-a">{ALCANCE[e.alcance] || ""}</span>
        <Marca e={{ ...e, alcance: "" }} />
        {material.editor && (
          <span className="acts">
            <button type="button" className="act" title="Editar" aria-label="Editar proceso" onClick={() => setModo("editar")}>
              ✎
            </button>
            <button type="button" className="act" title="Borrar" aria-label="Borrar proceso" onClick={() => setModo("borrar")}>
              ✕
            </button>
          </span>
        )}
      </header>
      {p.bloques.length ? <Flujo bloques={p.bloques} /> : <p className="note">Este proceso todavía no tiene bloques.</p>}
    </article>
  );
}

/* Formulario para crear o editar un proceso: nombre, tipo, bloques (título + explicación) y para quién */
function FormProceso({ i, seccion, e, onClose }) {
  const { sumarMaterial, cambiarMaterial, perderClave, toast } = useApp();
  const cfg = SECCIONES[seccion];
  const previo = e ? leerProceso(e.texto) : null;
  const [nombre, setNombre] = useState(e ? e.titulo : "");
  const [tipo, setTipo] = useState(previo ? previo.tipo : "ingreso");
  const [bloques, setBloques] = useState(previo && previo.bloques.length ? previo.bloques : [{ titulo: "", texto: "" }, { titulo: "", texto: "" }]);
  const [alcance, setAlcance] = useState("modelo");
  const [autor, setAutor] = useState(recordar.get("nombre"));
  const [err, setErr] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (k, campo, v) => setBloques(bloques.map((b, j) => (j === k ? { ...b, [campo]: v } : b)));
  const mover = (k, d) => {
    const l = [...bloques];
    [l[k], l[k + d]] = [l[k + d], l[k]];
    setBloques(l);
  };
  const sacar = (k) => setBloques(bloques.filter((_, j) => j !== k));

  const guardar = async (ev) => {
    ev.preventDefault();
    setErr("");
    const usados = bloques.filter((b) => b.titulo.trim());
    if (nombre.trim().length < 3) return setErr("Escribí el nombre del proceso.");
    if (!usados.length) return setErr("Cargá al menos un bloque con su título.");
    if (bloques.some((b) => !b.titulo.trim() && b.texto.trim())) return setErr("Hay un bloque con explicación pero sin título.");
    if (!autor.trim()) return setErr("Escribí tu nombre.");
    const texto = escribirProceso({ tipo, bloques: usados });
    if (texto.length > cfg.texto.max) return setErr(`El proceso es demasiado largo (${texto.length} de ${cfg.texto.max} caracteres): acortá las explicaciones.`);
    setEnviando(true);
    const comun = { autor, clave: recordar.get("clave"), web: "" };
    const r = e
      ? await modificar(e.id, { ...comun, accion: "editar", titulo: nombre, texto, link: "" })
      : await enviar({ ...comun, equipo: i.id, seccion, accion: "agregar", alcance, titulo: nombre, texto, link: "" });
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
    recordar.set("nombre", autor.trim());
    if (e) cambiarMaterial(r.item);
    else if (r.item) sumarMaterial(r.item);
    onClose();
    toast(e ? "Proceso guardado: ya lo ve todo el equipo." : "Proceso agregado: ya lo ve todo el equipo.");
  };

  return (
    <form className="glform aform pform" noValidate onSubmit={guardar}>
      <b className="aform-t">{e ? "Editar proceso" : `Nuevo proceso · ${cfg.nombre}`}</b>
      <div className="gf">
        <label htmlFor="pf-nombre">{cfg.titulo.label}</label>
        <input id="pf-nombre" maxLength={cfg.titulo.max} placeholder={cfg.titulo.ph} autoComplete="off" value={nombre} onChange={(ev) => setNombre(ev.target.value)} />
      </div>
      <div className="gf">
        <label>Tipo de proceso</label>
        <div className="aopts">
          {TIPOS_PROCESO.map((t) => (
            <label key={t.k} title={t.ayuda}>
              <input type="radio" checked={tipo === t.k} onChange={() => setTipo(t.k)} /> {t.nombre}
              {t.corto ? ` (${t.corto.toLowerCase()})` : ""}
            </label>
          ))}
        </div>
      </div>
      <div className="gf">
        <label>Bloques, en orden</label>
        <ol className="pf-bl">
          {bloques.map((b, k) => (
            <li key={k} className="pf-b">
              <span className="flb-n">{k + 1}</span>
              <div className="pf-c">
                <input
                  aria-label={`Título del bloque ${k + 1}`}
                  maxLength={MAX_TITULO_BLOQUE}
                  placeholder={k === 0 ? "Ej.: Recepción del equipo" : "Título del bloque"}
                  autoComplete="off"
                  value={b.titulo}
                  onChange={(ev) => cambiar(k, "titulo", ev.target.value)}
                />
                <textarea
                  aria-label={`Explicación del bloque ${k + 1}`}
                  maxLength={MAX_EXPLICACION}
                  placeholder="Breve explicación (opcional): qué se hace, quién lo hace, qué se registra."
                  value={b.texto}
                  onChange={(ev) => cambiar(k, "texto", ev.target.value)}
                />
              </div>
              <span className="pf-m">
                <button type="button" className="act" title="Subir" aria-label={`Subir el bloque ${k + 1}`} disabled={k === 0} onClick={() => mover(k, -1)}>
                  ↑
                </button>
                <button type="button" className="act" title="Bajar" aria-label={`Bajar el bloque ${k + 1}`} disabled={k === bloques.length - 1} onClick={() => mover(k, 1)}>
                  ↓
                </button>
                <button type="button" className="act" title="Sacar" aria-label={`Sacar el bloque ${k + 1}`} disabled={bloques.length === 1} onClick={() => sacar(k)}>
                  ✕
                </button>
              </span>
            </li>
          ))}
        </ol>
        {bloques.length < MAX_BLOQUES && (
          <button type="button" className="addb" style={{ marginTop: 0 }} onClick={() => setBloques([...bloques, { titulo: "", texto: "" }])}>
            + Agregar bloque
          </button>
        )}
      </div>
      {!e && (
        <div className="gf">
          <label>Para quién</label>
          <div className="aopts">
            <label>
              <input type="radio" checked={alcance === "modelo"} onChange={() => setAlcance("modelo")} /> Solo para {i.marca === "Marca a confirmar" ? "" : i.marca + " "}
              {i.modelo}
            </label>
            <label>
              <input type="radio" checked={alcance === "tipo"} onChange={() => setAlcance("tipo")} /> Para todos los {(GRP[i.ic] || "equipos").toLowerCase()}
            </label>
            <label>
              <input type="radio" checked={alcance === "todos"} onChange={() => setAlcance("todos")} /> Para todos los equipos
            </label>
          </div>
        </div>
      )}
      <div className="arow">
        <div className="gf">
          <label htmlFor="pf-autor">Tu nombre</label>
          <input id="pf-autor" maxLength={60} autoComplete="name" value={autor} onChange={(ev) => setAutor(ev.target.value)} />
        </div>
      </div>
      <p className="err" role="alert">
        {err}
      </p>
      <div className="gfa">
        <button type="submit" className="btn1" disabled={enviando}>
          {enviando ? "Guardando…" : "Guardar"}
        </button>
        <button type="button" className="btn2" onClick={onClose} disabled={enviando}>
          Cancelar
        </button>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Se publica al instante para todo el equipo. No incluyas contraseñas ni montos de dinero.
      </p>
    </form>
  );
}

export default function ProcesosTab({ i, area }) {
  const { material } = useApp();
  const seccion = seccionDe(area);
  const { lista, activo } = useSeccion(seccion, i, []);
  const [nuevo, setNuevo] = useState(false);
  const grupos = TIPOS_PROCESO.map((t) => ({ ...t, items: lista.filter((e) => leerProceso(e.texto).tipo === t.k) })).filter((g) => g.items.length);
  const editor = activo && material.editor;
  return (
    <>
      <div className="box procbox">
        <div className="sp-head">
          <h3>Procesos de {area === "tec" ? "servicio técnico" : "Comercial"}</h3>
          {editor && !nuevo && (
            <button type="button" className="btn2 sp-comp" onClick={() => setNuevo(true)}>
              + Agregar proceso
            </button>
          )}
        </div>
        {nuevo && <FormProceso i={i} seccion={seccion} onClose={() => setNuevo(false)} />}
        {!lista.length && !nuevo && (
          <p className="note" style={{ margin: 0 }}>
            {editor
              ? "Todavía no hay procesos. Armá el flujo bloque por bloque: cómo entra (in) y cómo sale (out), con una breve explicación de cada paso."
              : "Todavía no hay procesos cargados para este equipo."}
          </p>
        )}
        {grupos.map((g) => (
          <section className="procg" key={g.k}>
            {grupos.length > 1 && <h4 className="procg-t">{g.nombre}{g.corto ? ` (${g.corto.toLowerCase()})` : ""}</h4>}
            {g.items.map((e) => (
              <Proceso key={e.clave} e={e} i={i} seccion={seccion} />
            ))}
          </section>
        ))}
      </div>
      {!activo && material.estado !== "cargando" && <NoteBox>Los procesos se guardan en el Notion: hace falta la conexión configurada para verlos.</NoteBox>}
    </>
  );
}
