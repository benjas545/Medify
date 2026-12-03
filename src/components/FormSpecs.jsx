/* Catálogo Medify · formulario "Completar especificaciones" (solo el usuario editor).
   Muestra todos los datos de la lista del tipo de equipo (lib/fichaTecnica.js) con el valor actual, para copiarlos
   rápido del datasheet o el manual del Drive. Al guardar, manda solo lo que cambió, de a uno:
   - dato nuevo → Agregar · dato de la ficha → Editar (sobre el texto original) · dato que cargó el equipo → se modifica esa fila.
   Un campo que se deja vacío no cambia nada (para sacar un dato, ✕ en la tabla). */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { SECCIONES } from "../lib/secciones.js";
import { camposDe, claveDato } from "../lib/fichaTecnica.js";
import { enviar, modificar, recordar } from "../lib/material.js";
import { Ext } from "./ui.jsx";

export default function FormSpecs({ i, lista, docs, onClose }) {
  const { sumarMaterial, cambiarMaterial, perderClave, toast } = useApp();
  const max = SECCIONES.specs.texto.max;

  /* Filas: primero la lista del tipo, después los datos que ya tiene el modelo y no están en la lista */
  const actual = (nombre) => lista.find((e) => claveDato(e.titulo) === claveDato(nombre));
  const filas = [
    ...camposDe(i.ic).map((c) => ({ ...c, e: actual(c.nombre) })),
    ...lista.filter((e) => !camposDe(i.ic).some((c) => claveDato(c.nombre) === claveDato(e.titulo))).map((e) => ({ nombre: e.titulo, ayuda: "", e })),
  ];
  const [val, setVal] = useState(() => Object.fromEntries(filas.map((f) => [f.nombre, f.e ? f.e.texto || "" : ""])));
  const [autor, setAutor] = useState(recordar.get("nombre"));
  const [err, setErr] = useState("");
  const [avance, setAvance] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambios = filas.filter((f) => {
    const v = (val[f.nombre] || "").trim();
    return v && v !== (f.e ? (f.e.texto || "").trim() : "");
  });

  const guardar = async (ev) => {
    ev.preventDefault();
    setErr("");
    if (!autor.trim()) return setErr("Escribí tu nombre.");
    if (!cambios.length) return setErr("No cambiaste ningún dato.");
    setEnviando(true);
    const comun = { autor, clave: recordar.get("clave"), web: "" };
    let hechos = 0;
    for (const f of cambios) {
      setAvance(`Guardando ${hechos + 1} de ${cambios.length}…`);
      const texto = val[f.nombre].trim();
      let r;
      if (f.e && f.e.origen === "equipo") r = await modificar(f.e.id, { ...comun, accion: "editar", titulo: f.e.titulo, texto, link: "" });
      else
        r = await enviar({
          ...comun,
          equipo: i.id,
          seccion: "specs",
          alcance: "modelo",
          accion: f.e ? "editar" : "agregar",
          ...(f.e ? { original: f.e.clave } : {}),
          titulo: f.e ? f.e.titulo : f.nombre,
          texto,
          link: "",
        });
      if (r.claveMal) {
        perderClave();
        onClose();
        return toast(r.error);
      }
      if (r.sesionVencida) {
        toast(r.error);
        return setTimeout(() => window.location.reload(), 1500); // vuelve a la página de ingreso
      }
      if (r.error) {
        setEnviando(false);
        setAvance("");
        return setErr(`«${f.nombre}»: ${r.error}${hechos ? ` (los ${hechos} datos anteriores ya se guardaron)` : ""}`);
      }
      if (f.e && f.e.origen === "equipo") cambiarMaterial(r.item);
      else if (r.item) sumarMaterial(r.item);
      hechos++;
    }
    recordar.set("nombre", autor.trim());
    setEnviando(false);
    onClose();
    toast(hechos === 1 ? "Dato guardado: ya lo ve todo el equipo." : `${hechos} datos guardados: ya los ve todo el equipo.`);
  };

  return (
    <form className="glform aform spf" noValidate onSubmit={guardar}>
      <b className="aform-t">Completar especificaciones</b>
      <p className="note" style={{ margin: 0 }}>
        Copiá los valores del datasheet o el manual de este modelo, tal como figuran. Lo que no esté en la documentación, dejalo vacío: no lo completes de memoria.
      </p>
      {docs.length > 0 && (
        <div className="sp-links">
          {docs.map((x, k) => (
            <Ext className="btn2 drv" href={x[2]} key={k}>
              {x[1]}
            </Ext>
          ))}
        </div>
      )}
      <div className="spf-g">
        {filas.map((f, k) => {
          const id = `spf-${k}`;
          const cambio = cambios.includes(f);
          return (
            <div className={"spf-r" + (cambio ? " on" : "")} key={f.nombre}>
              <label htmlFor={id}>
                {f.nombre}
                {f.e && f.e.origen === "equipo" && <span className="por"> · {f.e.autor || "equipo"}</span>}
              </label>
              <input
                id={id}
                maxLength={max}
                placeholder={f.ayuda || ""}
                autoComplete="off"
                value={val[f.nombre]}
                onChange={(ev) => setVal({ ...val, [f.nombre]: ev.target.value })}
              />
            </div>
          );
        })}
      </div>
      <div className="arow">
        <div className="gf">
          <label htmlFor="spf-autor">Tu nombre</label>
          <input id="spf-autor" maxLength={60} autoComplete="name" value={autor} onChange={(ev) => setAutor(ev.target.value)} />
        </div>
      </div>
      <p className="err" role="alert">
        {err}
      </p>
      <div className="gfa">
        <button type="submit" className="btn1" disabled={enviando}>
          {enviando ? avance : cambios.length > 1 ? `Guardar ${cambios.length} datos` : "Guardar"}
        </button>
        <button type="button" className="btn2" onClick={onClose} disabled={enviando}>
          Cancelar
        </button>
      </div>
      <p className="note" style={{ margin: 0 }}>
        Se publica al instante en la ficha y en el comparador. Para sacar un dato, usá ✕ en la tabla. No incluyas contraseñas ni montos de dinero.
      </p>
    </form>
  );
}
