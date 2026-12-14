/* Catálogo Medify · pantalla "Oficina": los equipos que están en la oficina, según el proceso de Posventa
   "Ingreso de equipos a oficina": cada unidad con su estado, SN, datos del ingreso, observaciones y las tareas del
   checklist para tildar. Las unidades de una misma carga se agrupan por ingreso (n° de importación), con el resumen
   para la verificación final y el mail de cierre. Cada unidad es una fila del Notion (sección "oficina";
   formato en src/lib/oficina.js). El nombre del equipo lleva directo a su ficha en Servicio técnico. */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { ITEMS } from "../data/datos.js";
import { HOME, byId } from "../lib/catalogo.js";
import { SECCIONES } from "../lib/secciones.js";
import { DATOS, ESTADOS, MAX_DATO, MAX_NOVEDAD, MAX_OBS, MAX_TAREA, MAX_TAREAS, TAREAS_INGRESO, escribirUnidad, estadoDe, leerUnidad, mailDeCierre, novedad } from "../lib/oficina.js";
import { enviar, modificar, recordar } from "../lib/material.js";
import { PageNav } from "../components/Layout.jsx";
import { NoteBox } from "../components/ui.jsx";

const cfg = SECCIONES.oficina;
const nombreEquipo = (i) => (i ? (i.marca === "Marca a confirmar" ? "" : i.marca + " ") + i.modelo : "Equipo que ya no está en el catálogo");
const fecha = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "numeric" });
  } catch {
    return "";
  }
};
const orden = (k) => ESTADOS.findIndex((e) => e.k === k);
/* Quién firma las novedades: el nombre guardado en este navegador o el usuario con el que entró */
const useQuien = () => {
  const { sesion } = useApp();
  return () => recordar.get("nombre") || sesion?.usuario || "Equipo";
};
/* Desde cuándo está en el estado actual: la última novedad "Pasó a …" o la fecha de carga */
const desde = (u, e) => {
  const n = [...u.seguimiento].reverse().find((x) => /^(pasó a|ingresó)/i.test(x.texto));
  return n ? n.fecha.slice(0, 5) : fecha(e.fecha);
};
const pendientes = (u) => u.tareas.filter((t) => !t.hecha).length;
const faltan = (n) => `Falta${n === 1 ? "" : "n"} ${n} ${n === 1 ? "casilla" : "casillas"} por tildar`;

/* Sesión vencida o link para editar cambiado: mismo aviso en todos los guardados */
function useGuardar() {
  const { cambiarMaterial, quitarMaterial, sumarMaterial, perderClave, toast } = useApp();
  return async (pedido, { alGuardar } = {}) => {
    const r = await pedido();
    if (r.claveMal) {
      perderClave();
      toast(r.error);
      return r;
    }
    if (r.sesionVencida) {
      toast(r.error);
      setTimeout(() => window.location.reload(), 1500); // vuelve a la página de ingreso
      return r;
    }
    if (!r.error && alGuardar) alGuardar(r, { cambiarMaterial, quitarMaterial, sumarMaterial });
    return r;
  };
}

/* Una unidad: estado, equipo (link a su ficha), SN, datos del ingreso, observaciones y tareas para tildar */
function Unidad({ e, ingresos }) {
  const { material, openItem, cambiarMaterial, toast } = useApp();
  const guardar = useGuardar();
  const quien = useQuien();
  const [modo, setModo] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [nota, setNota] = useState("");
  const [verTareas, setVerTareas] = useState(false);
  const [verTodo, setVerTodo] = useState(false);
  const u = leerUnidad(e.texto);
  const eq = byId(e.equipo);
  const est = estadoDe(u.estado);
  const hechas = u.tareas.length - pendientes(u);
  const editor = material.editor;
  const datos = DATOS.filter((d) => d.k !== "ingreso" && u[d.k]);

  /* Tildar una tarea o cambiar el estado: se ve al instante y se guarda en el Notion; si falla, vuelve atrás */
  const cambiar = async (nuevo) => {
    const texto = escribirUnidad({ ...u, ...nuevo });
    cambiarMaterial({ ...e, texto });
    setOcupado(true);
    const r = await guardar(() =>
      modificar(e.id, { accion: "editar", titulo: e.titulo, texto, link: "", autor: recordar.get("nombre") || e.autor, clave: recordar.get("clave"), web: "" }),
    );
    setOcupado(false);
    if (r.error) {
      cambiarMaterial(e);
      toast(r.error);
      return false;
    }
    return true;
  };
  const tildar = (k) => cambiar({ tareas: u.tareas.map((t, j) => (j === k ? { ...t, hecha: !t.hecha } : t)) });
  const cambiarEstado = (k) => {
    const n = pendientes(u);
    /* "Todas las casillas deben estar marcadas: si falta alguna, el ingreso se considera incompleto" */
    if (estadoDe(k).cierra && n) return toast(`${faltan(n)}: el ingreso está incompleto. Tildalas o pasala a No conformidad.`);
    /* El cambio queda anotado en el seguimiento */
    cambiar({ estado: k, seguimiento: [...u.seguimiento, novedad("Pasó a " + estadoDe(k).nombre, quien())] });
  };
  const anotar = async (ev) => {
    ev.preventDefault();
    if (!nota.trim() || ocupado) return;
    if (await cambiar({ seguimiento: [...u.seguimiento, novedad(nota, quien())] })) setNota("");
  };
  const tareasCompletas = u.tareas.length > 0 && hechas === u.tareas.length;
  const seg = verTodo ? u.seguimiento : u.seguimiento.slice(-3);

  if (modo === "editar") return <FormUnidad e={e} ingresos={ingresos} onClose={() => setModo(null)} />;
  if (modo === "borrar") return <Borrar e={e} onClose={() => setModo(null)} />;
  return (
    <article className={"ofi ofi-" + u.estado}>
      <div className={"ofi-est ofi-e-" + u.estado} title={est.ayuda}>
        {editor ? (
          <label>
            <span className="ofi-est-l">Estado</span>
            <select value={u.estado} disabled={ocupado} onChange={(ev) => cambiarEstado(ev.target.value)} aria-label="Cambiar el estado">
              {ESTADOS.map((x) => (
                <option key={x.k} value={x.k}>
                  {x.nombre}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <b>{est.nombre}</b>
        )}
        <span className="ofi-est-d">{ocupado ? "Guardando…" : `desde el ${desde(u, e)}`}</span>
      </div>
      <header className="ofi-h">
        {eq ? (
          <button type="button" className="ofi-eq" title="Abrir su ficha en Servicio técnico" onClick={() => openItem(eq.id, 0, "tec")}>
            {nombreEquipo(eq)} <span aria-hidden="true">›</span>
          </button>
        ) : (
          <b className="ofi-eq">{nombreEquipo(null)}</b>
        )}
        <span className="ofi-id">
          SN {e.titulo}
          {u.ingreso ? ` · Ingreso ${u.ingreso}` : ""}
        </span>
        {editor && (
          <span className="acts">
            <button type="button" className="act" title="Editar" aria-label="Editar la unidad" onClick={() => setModo("editar")}>
              ✎
            </button>
            <button type="button" className="act" title="Borrar" aria-label="Borrar la unidad" onClick={() => setModo("borrar")}>
              ✕
            </button>
          </span>
        )}
      </header>
      {datos.length > 0 && (
        <dl className="ofi-d">
          {datos.map((d) => (
            <div key={d.k}>
              <dt>{d.nombre}</dt>
              <dd>{u[d.k]}</dd>
            </div>
          ))}
        </dl>
      )}
      {u.observaciones && (
        <p className="ofi-p">
          <b>Observaciones:</b> {u.observaciones}
        </p>
      )}
      {tareasCompletas && !verTareas && (
        <p className="ofi-tc">
          ✓ Checklist completo ({hechas} de {u.tareas.length}){" "}
          <button type="button" className="lnk" onClick={() => setVerTareas(true)}>
            Ver
          </button>
        </p>
      )}
      {u.tareas.length > 0 && (!tareasCompletas || verTareas) && (
        <ul className="ofi-tl">
          {u.tareas.map((t, k) => (
            <li key={k} className={t.hecha ? "hecha" : ""}>
              <label>
                <input type="checkbox" checked={t.hecha} disabled={!editor || ocupado} onChange={() => tildar(k)} />
                <span>{t.texto}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {(u.seguimiento.length > 0 || editor) && (
        <section className="ofi-seg" aria-label="Seguimiento">
          <b className="ofi-seg-t">Seguimiento</b>
          {u.seguimiento.length > 3 && (
            <button type="button" className="lnk" onClick={() => setVerTodo(!verTodo)}>
              {verTodo ? "Ver solo lo último" : `Ver todo (${u.seguimiento.length})`}
            </button>
          )}
          {seg.length > 0 && (
            <ol className="ofi-segl">
              {seg.map((n, k) => (
                <li key={k} className={/^pasó a /i.test(n.texto) ? "ofi-seg-e" : ""}>
                  <span className="ofi-seg-f">
                    {n.fecha.slice(0, 5)} · {n.autor}
                  </span>
                  <span>{n.texto}</span>
                </li>
              ))}
            </ol>
          )}
          {editor && (
            <form className="ofi-seg-a" onSubmit={anotar}>
              <input
                aria-label="Agregar al seguimiento"
                maxLength={MAX_NOVEDAD}
                placeholder="Qué se hizo o qué falta. Ej.: Se pidió la placa de batería"
                value={nota}
                disabled={ocupado}
                onChange={(ev) => setNota(ev.target.value)}
              />
              <button type="submit" className="btn2" disabled={ocupado || !nota.trim()}>
                Agregar
              </button>
            </form>
          )}
        </section>
      )}
      <footer className="ofi-f">
        {u.tareas.length > 0 && !tareasCompletas && (
          <span>
            {hechas} de {u.tareas.length} tareas
          </span>
        )}
        <span>
          Cargó {e.autor || "el equipo"}
          {e.fecha ? ` · ${fecha(e.fecha)}` : ""}
        </span>
      </footer>
    </article>
  );
}

/* Borrar: solo para unidades cargadas por error (las que se van de la oficina pasan a "En depósito o entregado") */
function Borrar({ e, onClose }) {
  const guardar = useGuardar();
  const { toast } = useApp();
  const [enviando, setEnviando] = useState(false);
  const ok = async () => {
    setEnviando(true);
    const r = await guardar(() => modificar(e.id, { accion: "borrar", autor: recordar.get("nombre") || e.autor, clave: recordar.get("clave"), web: "" }), {
      alGuardar: (_, { quitarMaterial }) => quitarMaterial(e.id),
    });
    setEnviando(false);
    if (r.error) return toast(r.error);
    onClose();
    toast("Unidad borrada.");
  };
  return (
    <div className="ofi ofi-borrar">
      <p style={{ margin: 0 }}>
        ¿Borrar la unidad SN <b>{e.titulo}</b> ({nombreEquipo(byId(e.equipo))})? Usalo solo si se cargó por error: si el equipo se fue de la oficina, cambiá el estado a «En depósito o entregado» y queda en el historial.
      </p>
      <div className="gfa">
        <button type="button" className="btn1" disabled={enviando} onClick={ok}>
          {enviando ? "Borrando…" : "Borrar"}
        </button>
        <button type="button" className="btn2" disabled={enviando} onClick={onClose}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

/* Opciones del buscador de equipos: "Marca Modelo" → id de la ficha */
const OPCIONES = ITEMS.map((i) => [nombreEquipo(i), i.id]).sort((a, b) => a[0].localeCompare(b[0], "es"));
const idPorNombre = (n) => {
  const t = n.trim().toLowerCase();
  return (OPCIONES.find(([x]) => x.toLowerCase() === t) || [])[1] || "";
};

/* Formulario para cargar o editar una unidad */
function FormUnidad({ e, ingresos, onClose }) {
  const { toast } = useApp();
  const guardar = useGuardar();
  const quien = useQuien();
  const previo = e ? leerUnidad(e.texto) : null;
  const [equipo, setEquipo] = useState(e ? nombreEquipo(byId(e.equipo)) : "");
  const [sn, setSn] = useState(e ? e.titulo : "");
  const [estado, setEstado] = useState(previo ? previo.estado : "verificar");
  const [datos, setDatos] = useState(Object.fromEntries(DATOS.map((d) => [d.k, previo ? previo[d.k] : d.k === "encargado" ? recordar.get("nombre") : ""])));
  const [obs, setObs] = useState(previo ? previo.observaciones : "");
  const [tareas, setTareas] = useState(previo ? (previo.tareas.length ? previo.tareas : [{ texto: "", hecha: false }]) : TAREAS_INGRESO.map((texto) => ({ texto, hecha: false })));
  const [autor, setAutor] = useState(recordar.get("nombre"));
  const [err, setErr] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiarTarea = (k, v) => setTareas(tareas.map((t, j) => (j === k ? { ...t, texto: v } : t)));
  const est = estadoDe(estado);

  const enviarForm = async (ev) => {
    ev.preventDefault();
    setErr("");
    const id = e ? e.equipo : idPorNombre(equipo);
    if (!id) return setErr("Elegí el equipo de la lista (escribí la marca o el modelo y tocá la opción).");
    if (sn.trim().length < 3) return setErr("Escribí el n° de serie (SN) del equipo. Si no tiene, algo que lo distinga.");
    const n = tareas.filter((t) => t.texto.trim() && !t.hecha).length;
    if (est.cierra && n) return setErr(`${faltan(n)}: con alguna sin tildar, el ingreso queda incompleto.`);
    if (!autor.trim()) return setErr("Escribí tu nombre.");
    /* El seguimiento se conserva; si cambió el estado (o es una unidad nueva), queda anotado */
    const seguimiento = previo ? previo.seguimiento : [];
    const cambio = !previo ? novedad("Ingresó: " + est.nombre, autor.trim() || quien()) : previo.estado !== estado ? novedad("Pasó a " + est.nombre, autor.trim() || quien()) : null;
    const texto = escribirUnidad({ estado, observaciones: obs, tareas, ...datos, seguimiento: cambio ? [...seguimiento, cambio] : seguimiento });
    setEnviando(true);
    const comun = { autor, clave: recordar.get("clave"), web: "", titulo: sn, texto, link: "" };
    const r = await guardar(
      () => (e ? modificar(e.id, { ...comun, accion: "editar" }) : enviar({ ...comun, equipo: id, seccion: "oficina", accion: "agregar", alcance: "modelo" })),
      {
        alGuardar: (res, { cambiarMaterial, sumarMaterial }) => {
          if (!res.item) return;
          if (e) cambiarMaterial(res.item);
          else sumarMaterial(res.item);
        },
      },
    );
    setEnviando(false);
    if (r.claveMal || r.sesionVencida) return onClose();
    if (r.error) return setErr(r.error);
    recordar.set("nombre", autor.trim());
    onClose();
    toast(e ? "Unidad guardada." : "Unidad agregada: ya la ve todo el equipo.");
  };

  return (
    <form className="glform aform ofiform" noValidate onSubmit={enviarForm}>
      <b className="aform-t">{e ? "Editar unidad" : "Unidad nueva en la oficina"}</b>
      <div className="arow">
        <div className="gf">
          <label htmlFor="of-eq">Equipo (marca y modelo)</label>
          {e ? (
            <input id="of-eq" value={equipo} disabled />
          ) : (
            <>
              <input id="of-eq" list="of-eqs" placeholder="Escribí la marca o el modelo" autoComplete="off" value={equipo} onChange={(ev) => setEquipo(ev.target.value)} />
              <datalist id="of-eqs">
                {OPCIONES.map(([n, id]) => (
                  <option key={id} value={n} />
                ))}
              </datalist>
            </>
          )}
        </div>
        <div className="gf">
          <label htmlFor="of-sn">{cfg.titulo.label}</label>
          <input id="of-sn" maxLength={cfg.titulo.max} placeholder={cfg.titulo.ph} autoComplete="off" value={sn} onChange={(ev) => setSn(ev.target.value)} />
        </div>
      </div>
      <div className="ofi-fd">
        {DATOS.map((d) => (
          <div className="gf" key={d.k}>
            <label htmlFor={"of-" + d.k}>{d.label}</label>
            <input
              id={"of-" + d.k}
              maxLength={MAX_DATO}
              placeholder={d.ph}
              autoComplete="off"
              list={d.k === "ingreso" ? "of-ings" : undefined}
              value={datos[d.k]}
              onChange={(ev) => setDatos({ ...datos, [d.k]: ev.target.value })}
            />
          </div>
        ))}
        <datalist id="of-ings">
          {ingresos.map((x) => (
            <option key={x} value={x} />
          ))}
        </datalist>
      </div>
      <div className="gf">
        <label>Estado</label>
        <div className="aopts ofi-opts">
          {ESTADOS.map((x) => (
            <label key={x.k} title={x.ayuda}>
              <input type="radio" checked={estado === x.k} onChange={() => setEstado(x.k)} /> {x.nombre}
            </label>
          ))}
        </div>
        <p className="note" style={{ margin: "4px 0 0" }}>
          {est.ayuda}
        </p>
      </div>
      <div className="gf">
        <label htmlFor="of-obs">Observaciones (opcional)</label>
        <textarea
          id="of-obs"
          maxLength={MAX_OBS}
          placeholder="Lo que hay que saber de la unidad. Ej.: Falta el cable de alimentación. Lo del día a día va en «Seguimiento», en la tarjeta."
          value={obs}
          onChange={(ev) => setObs(ev.target.value)}
        />
      </div>
      <div className="gf">
        <label>Tareas del checklist (se tildan en la tarjeta)</label>
        <ol className="ofi-ft">
          {tareas.map((t, k) => (
            <li key={k}>
              <input aria-label={`Tarea ${k + 1}`} maxLength={MAX_TAREA} placeholder="Tarea" autoComplete="off" value={t.texto} onChange={(ev) => cambiarTarea(k, ev.target.value)} />
              <button type="button" className="act" title="Sacar" aria-label={`Sacar la tarea ${k + 1}`} disabled={tareas.length === 1} onClick={() => setTareas(tareas.filter((_, j) => j !== k))}>
                ✕
              </button>
            </li>
          ))}
        </ol>
        {tareas.length < MAX_TAREAS && (
          <button type="button" className="addb" style={{ marginTop: 0 }} onClick={() => setTareas([...tareas, { texto: "", hecha: false }])}>
            + Agregar tarea
          </button>
        )}
        {!e && (
          <p className="note" style={{ margin: "6px 0 0" }}>
            Vienen cargados los pasos por unidad del proceso de Posventa «Ingreso de equipos a oficina». Sacá o cambiá los que no correspondan (por ejemplo, para un equipo que vino a reparar).
          </p>
        )}
      </div>
      <div className="arow">
        <div className="gf">
          <label htmlFor="of-autor">Tu nombre</label>
          <input id="of-autor" maxLength={60} autoComplete="name" value={autor} onChange={(ev) => setAutor(ev.target.value)} />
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

/* Resumen de un ingreso: verificación final (punto 5) y mail de cierre (punto 6) */
function ResumenIngreso({ ingreso, unidades }) {
  const { toast } = useApp();
  const [ver, setVer] = useState(false);
  const datos = unidades.map(({ m, u }) => ({ nombre: nombreEquipo(byId(m.equipo)), marca: byId(m.equipo)?.marca, sn: m.titulo, u }));
  const listas = unidades.filter(({ u }) => estadoDe(u.estado).cierra).length;
  const nc = unidades.filter(({ u }) => u.estado === "nc").length;
  const mail = mailDeCierre(ingreso, datos);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(mail);
      toast("Mail copiado: pegalo en el correo y adjuntá los checklists en PDF.");
    } catch {
      setVer(true);
      toast("Seleccioná el texto y copialo con Ctrl+C.");
    }
  };
  return (
    <div className="ofi-ing">
      <div className="ofi-ing-h">
        <div>
          <b>Ingreso {ingreso}</b>
          <span className="note">
            {" "}
            · {unidades.length} {unidades.length === 1 ? "unidad" : "unidades"} · {listas} verificadas{nc ? ` · ${nc} con No conformidad` : ""}
          </span>
        </div>
        <span className="ofi-ing-a">
          <button type="button" className="btn2" onClick={copiar}>
            Copiar mail de cierre
          </button>
          <button type="button" className="lnk" aria-expanded={ver} onClick={() => setVer(!ver)}>
            {ver ? "Ocultar" : "Ver"} mail
          </button>
        </span>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Antes de cerrar, compará con la lista de Compras: cantidades, modelos, versiones, faltantes o bultos desconocidos. Si viene un artículo de más (un transductor o
        una batería), sumalo al mail con su SN.
      </p>
      {ver && <textarea className="ofi-mail" readOnly value={mail} onFocus={(ev) => ev.target.select()} />}
    </div>
  );
}

export default function Oficina() {
  const { material } = useApp();
  const [filtro, setFiltro] = useState("");
  const [ingreso, setIngreso] = useState("");
  const [nuevo, setNuevo] = useState(false);
  const [historial, setHistorial] = useState(false);
  const todas = material.items
    .filter((m) => m.seccion === "oficina" && m.accion === "agregar")
    .map((m) => ({ m, u: leerUnidad(m.texto) }))
    .sort((a, b) => orden(a.u.estado) - orden(b.u.estado) || String(a.m.fecha).localeCompare(String(b.m.fecha)));
  const ingresos = [...new Set(todas.map((x) => x.u.ingreso).filter(Boolean))].sort();
  const delIngreso = todas.filter((x) => !ingreso || x.u.ingreso === ingreso);
  const adentro = delIngreso.filter((x) => x.u.estado !== "salio");
  const salieron = delIngreso.filter((x) => x.u.estado === "salio").reverse();
  const cuenta = (k) => adentro.filter((x) => x.u.estado === k).length;
  const lista = adentro.filter((x) => !filtro || x.u.estado === filtro);
  const activo = material.estado === "ok";
  const editor = activo && material.editor;

  return (
    <>
      <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], ["Oficina", null]]} />
      <div className="glhead">
        <div>
          <h1 className="ttl" style={{ margin: 0 }}>
            Equipos en la oficina
          </h1>
          <p className="note" style={{ margin: "4px 0 0" }}>
            El control de cada unidad que entra (proceso de Posventa «Ingreso de equipos a oficina») y los equipos que esperan arreglo. Tocá el nombre de un equipo para ir
            a su ficha de Servicio técnico.
          </p>
        </div>
        {editor && !nuevo && (
          <button type="button" className="btn1" onClick={() => setNuevo(true)}>
            + Agregar unidad
          </button>
        )}
      </div>
      {nuevo && <FormUnidad ingresos={ingresos} onClose={() => setNuevo(false)} />}
      {activo && todas.length > 0 && (
        <div className="ofi-bar">
          {ingresos.length > 0 && (
            <label className="ofi-sel">
              Ingreso{" "}
              <select
                value={ingreso}
                onChange={(ev) => {
                  setIngreso(ev.target.value);
                  setFiltro("");
                }}
              >
                <option value="">Todos</option>
                {ingresos.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
          )}
          {adentro.length > 0 && (
            <div className="ofi-fil" role="group" aria-label="Filtrar por estado">
              <button type="button" aria-pressed={!filtro} onClick={() => setFiltro("")}>
                Todos <span>{adentro.length}</span>
              </button>
              {ESTADOS.filter((x) => x.k !== "salio" && cuenta(x.k)).map((x) => (
                <button type="button" key={x.k} aria-pressed={filtro === x.k} onClick={() => setFiltro(filtro === x.k ? "" : x.k)}>
                  {x.nombre} <span>{cuenta(x.k)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {ingreso && <ResumenIngreso ingreso={ingreso} unidades={delIngreso} />}
      {activo && !adentro.length && !nuevo && (
        <p className="note">
          {ingreso ? "Todas las unidades de este ingreso ya están en el depósito o entregadas." : editor ? "No hay equipos cargados en la oficina. Sumá el primero con «+ Agregar unidad»." : "No hay equipos cargados en la oficina."}
        </p>
      )}
      <div className="ofil">
        {lista.map(({ m }) => (
          <Unidad key={m.id} e={m} ingresos={ingresos} />
        ))}
      </div>
      {salieron.length > 0 && (
        <section className="ofi-hist">
          <button type="button" className="lnk" aria-expanded={historial} onClick={() => setHistorial(!historial)}>
            {historial ? "Ocultar" : "Ver"} los que ya están en el depósito o se entregaron ({salieron.length})
          </button>
          {historial && (
            <div className="ofil">
              {salieron.map(({ m }) => (
                <Unidad key={m.id} e={m} ingresos={ingresos} />
              ))}
            </div>
          )}
        </section>
      )}
      {!activo && material.estado !== "cargando" && <NoteBox>Los equipos de la oficina se guardan en el Notion: hace falta la conexión configurada para verlos.</NoteBox>}
    </>
  );
}
