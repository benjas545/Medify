/* Catálogo Medify · comparador de hasta MAX_CMP modelos.
   Compara lo que cada ficha tiene de verdad: documentos del Drive (lo que más hay cargado), datos del Notion
   (especificaciones y datos que pide el cliente), problemas registrados y la guía "Para vender",
   incluido lo que el equipo agregó o editó desde la página.
   - "Qué comparar": todo o una sola sección (por ejemplo, solo los documentos del Drive).
   - "Mostrar solo diferencias": oculta las filas que son iguales en todos los modelos.
   - Los modelos se suman desde las tarjetas, la ficha, "Todos los equipos" o el selector de esta pantalla. */
import { useState } from "react";
import { useApp } from "../store.jsx";
import { CATS, GORD, GRP, HOME, ITEMS, MAX_CMP, byCatalogOrder, byId, lineOrder, norm } from "../lib/catalogo.js";
import { comFacts } from "../data/ventas.js";
import { baseDe, specsDe } from "../lib/bases.js";
import { camposDe, claveDato } from "../lib/fichaTecnica.js";
import { armar } from "../lib/material.js";
import { NOMBRE_CARPETA, ORDEN_CARPETAS } from "../lib/carpetas.js";
import { PageNav } from "../components/Layout.jsx";
import { Badge, Ext, Gl, Ico, NoInfo } from "../components/ui.jsx";

const NA = ({ t = "Sin dato" }) => <span className="na">{t}</span>;
const MAX_PROB = 6; // problemas que se listan por modelo; el resto, con "y N más"

/* Secciones y su orden según el área */
const SECS = { venta: "Para vender", datos: "Especificaciones y datos", drive: "Documentos del Drive", prob: "Problemas del Notion" };
const ORDEN_SECS = { com: ["venta", "datos", "drive", "prob"], tec: ["drive", "prob", "datos", "venta"] };

const marcaDe = (i) => (i.marca === "Marca a confirmar" ? "" : i.marca + " ");
/* Marca + modelo sin repetir la marca ("Canis 2", no "Canis Canis 2") */
const nombreDe = (i) => (norm(i.modelo).startsWith(norm(i.marca)) ? i.modelo : marcaDe(i) + i.modelo);
const carpetasDe = (i) => (i.tec.sdNone ? [] : i.tec.sd || []);

/* Lista de textos (con términos del glosario) o "Sin dato" */
function Lista({ items }) {
  if (!items.length) return <NA />;
  return (
    <ul className="cmp-l">
      {items.map((x, k) => (
        <li key={k}>{typeof x === "string" ? <Gl text={x} /> : x}</li>
      ))}
    </ul>
  );
}

/* Selector para sumar un modelo: primero los del mismo tipo de equipo, después el resto por línea */
function SumarModelo({ its }) {
  const { S, cmp, toggleCmp } = useApp();
  const lleno = cmp.length >= MAX_CMP;
  const tipos = [...new Set(its.map((i) => i.ic))];
  const libres = ITEMS.filter((i) => !cmp.includes(i.id) && i.st !== "pend");
  const grupos = [
    ...tipos.map((t) => [`Mismo tipo: ${GRP[t]}`, libres.filter((i) => i.ic === t).sort(byCatalogOrder)]),
    ...lineOrder(S.role).map((cat) => [
      CATS[cat].name,
      libres.filter((i) => i.cat === cat && !tipos.includes(i.ic)).sort((a, b) => GORD.indexOf(a.ic) - GORD.indexOf(b.ic) || byCatalogOrder(a, b)),
    ]),
  ].filter(([, l]) => l.length);
  return (
    <label className="cmp-add">
      <span>Sumar un modelo</span>
      <select value="" disabled={lleno} onChange={(e) => e.target.value && toggleCmp(e.target.value)}>
        <option value="">{lleno ? `Máximo ${MAX_CMP}: quitá uno para sumar otro` : "Elegí un modelo…"}</option>
        {grupos.map(([n, l]) => (
          <optgroup key={n} label={n}>
            {l.map((i) => (
              <option key={i.id} value={i.id}>
                {nombreDe(i)} · {i.equipo}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export default function Compare() {
  const { S, cmp, setCmp, toggleCmp, openItem, material } = useApp();
  const [ver, setVer] = useState("todo");
  const [soloDif, setSoloDif] = useState(false);
  const its = cmp.map(byId).filter(Boolean);
  const nav = <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], ["Comparar modelos", null]]} />;

  if (its.length < 2)
    return (
      <>
        {nav}
        <div className="box cmp-vacio">
          <h1 className="ttl">Comparar modelos</h1>
          <p className="note">
            {its.length === 1
              ? `Tenés elegido ${nombreDe(its[0])}. Sumá al menos otro modelo para comparar.`
              : `Elegí entre 2 y ${MAX_CMP} modelos: tildá "Comparar" en las tarjetas o en "Todos los equipos", tocá "+ Comparar" dentro de una ficha o elegilos acá.`}
          </p>
          {its.length === 1 && (
            <p className="cmp-uno">
              <span className="tc">
                {its[0].modelo}
                <button aria-label={"Quitar " + its[0].modelo} onClick={() => toggleCmp(its[0].id)}>
                  ×
                </button>
              </span>
            </p>
          )}
          <SumarModelo its={its} />
        </div>
      </>
    );

  /* Lo que se ve en la ficha (contenido base + lo que agregó o editó el equipo), igual que useSeccion */
  const seccion = (s, i, base = baseDe(s, i)) => (material.estado === "ok" ? armar(material.items, { seccion: s, ficha: i, base }) : base.map((b) => ({ ...b, origen: "base" })));
  const titulos = (s, i) => seccion(s, i).map((e) => e.titulo).filter(Boolean);

  /* Filas: { sec } = título de sección · { label, cells, diff } = fila de datos.
     claves: un texto por modelo para saber si la fila difiere entre ellos */
  const filas = [];
  const sec = (k) => filas.push({ sec: k });
  const fila = (label, cells, claves) => filas.push({ label, cells, diff: new Set(claves.map((x) => norm(x || ""))).size > 1 });

  const bloques = {
    general() {
      sec("general");
      fila("Línea", its.map((i) => CATS[i.cat].name), its.map((i) => i.cat));
      fila("Tipo de equipo", its.map((i) => i.equipo), its.map((i) => i.equipo));
      fila("Marca", its.map((i) => (marcaDe(i) ? i.marca : <NA t="A confirmar" />)), its.map((i) => i.marca));
      fila(
        "Características",
        its.map((i) =>
          i.chips.length ? (
            <div className="pills">
              {i.chips.map((x) => (
                <span className="chip" key={x}>
                  {x}
                </span>
              ))}
            </div>
          ) : (
            <NA />
          ),
        ),
        its.map((i) => i.chips.join("|")),
      );
    },
    venta() {
      sec("venta");
      const resumen = its.map((i) => titulos("resumen", i)[0] || "");
      fila("En pocas palabras", resumen.map((x) => (x ? <Gl text={x} /> : <NA />)), resumen);
      fila("Ideal para", its.map((i) => (i.com.para ? <Gl text={i.com.para} /> : <NA />)), its.map((i) => i.com.para));
      for (const [s, label] of [
        ["destacar", "Qué destacar"],
        ["cerrar", "Antes de cerrar, confirmá"],
      ]) {
        const l = its.map((i) => titulos(s, i));
        fila(label, l.map((x) => <Lista items={x} />), l.map((x) => x.join("|")));
      }
      const acc = its.map((i) => seccion("accesorios", i));
      fila(
        "Accesorios",
        acc.map((l) =>
          l.length ? (
            <div className="pills">
              {l.map((e) => (
                <span className={"chip" + (e.importante ? " chip-imp" : "")} key={e.clave}>
                  {e.importante && <b className="imp">Importante</b>}
                  {e.link ? <Ext href={e.link}>{e.titulo} ↗</Ext> : e.titulo}
                </span>
              ))}
            </div>
          ) : (
            <NA />
          ),
        ),
        acc.map((l) => l.map((e) => e.titulo).join("|")),
      );
      const media = its.map((i) => titulos("media", i));
      fila("Pitch y material de venta", media.map((x) => <Lista items={x} />), media.map((x) => x.join("|")));
    },
    datos() {
      sec("datos");
      /* Especificaciones de cada modelo (ficha + lo que cargó el equipo). Una fila por dato, emparejando por nombre
         ("Área activa" = "area activa"), en el orden de la lista del tipo y después los datos que no están en la lista */
      const S = its.map((i) => specsDe(i, material));
      const valor = (l, k) => (l.find((e) => claveDato(e.titulo) === k) || {}).texto || "";
      const datos = [];
      const sumar = (k, label) => {
        if (!datos.some((d) => d.k === k) && S.some((l) => valor(l, k))) datos.push({ k, label });
      };
      for (const i of its) for (const c of camposDe(i.ic)) sumar(claveDato(c.nombre), c.nombre);
      for (const l of S) for (const e of l) sumar(claveDato(e.titulo), e.titulo);
      if (datos.length) {
        const n = S.map((l) => datos.filter((d) => valor(l, d.k)).length);
        fila("Datos cargados", n.map((x) => (x ? <b>{x}</b> : <NA t="Ninguno: están en el manual (Documentos del Drive)" />)), n.map(String));
      }
      for (const { k, label } of datos) {
        const v = S.map((l) => valor(l, k));
        fila(label, v.map((x) => (x ? <Gl text={x} /> : <NA />)), v);
      }
      const facts = its.map(comFacts);
      if (!datos.length && !facts.some((f) => f.length))
        return fila(
          "Especificaciones",
          its.map(() => <NA t={material.editor ? "Sin cargar: completalas desde la ficha, pestaña Especificaciones" : "Sin cargar: están en el manual (Documentos del Drive)"} />),
          its.map(() => ""),
        );
      fila(
        "Datos que suele pedir el cliente",
        facts.map((l) => <Lista items={l.map((f) => (f.url ? <Ext href={f.url}>{f.t} ↗</Ext> : f.t))} />),
        facts.map((l) => l.map((f) => f.t).join("|")),
      );
    },
    drive() {
      sec("drive");
      const L = its.map(carpetasDe);
      fila(
        "Carpetas en el Drive",
        its.map((i, k) => (i.tec.sdNone ? <NoInfo /> : L[k].length ? <b>{L[k].length}</b> : <NA t="Links pendientes" />)),
        L.map((l) => String(l.length)),
      );
      const tipos = ORDEN_CARPETAS.filter((t) => L.some((l) => l.some((x) => x[0] === t)));
      for (const t of tipos) {
        const deTipo = L.map((l) => l.filter((x) => x[0] === t));
        fila(
          NOMBRE_CARPETA[t] || t,
          deTipo.map((l, k) =>
            l.length ? (
              <div className="cmp-docs">
                {l.map((x, j) => (
                  <Ext className="cmp-doc" href={x[2]} key={j}>
                    {x[1]} ↗
                  </Ext>
                ))}
              </div>
            ) : its[k].tec.sdNone ? (
              <NA t="—" />
            ) : !L[k].length ? (
              <NA t="Pendiente" />
            ) : (
              <NA t="No hay" />
            ),
          ),
          deTipo.map((l) => (l.length ? "si" : "no")),
        );
      }
      const delEquipo = its.map((i) => seccion("carpetas", i, []));
      if (delEquipo.some((l) => l.length))
        fila(
          "Cargado por el equipo",
          delEquipo.map((l) =>
            l.length ? (
              <div className="cmp-docs">
                {l.map((e) => (
                  <Ext className="cmp-doc" href={e.archivo?.url || e.link} key={e.clave}>
                    {e.titulo} ↗
                  </Ext>
                ))}
              </div>
            ) : (
              <NA t="No hay" />
            ),
          ),
          delEquipo.map((l) => l.map((e) => e.titulo).join("|")),
        );
    },
    prob() {
      sec("prob");
      fila(
        "Problemas registrados",
        its.map((i) => (i.tec.prob.length ? <b>{i.tec.prob.length}</b> : <NA t="Sin registros" />)),
        its.map((i) => String(i.tec.prob.length)),
      );
      fila(
        "Cuáles",
        its.map((i) =>
          i.tec.prob.length ? (
            <ul className="cmp-l">
              {i.tec.prob.slice(0, MAX_PROB).map((f, k) => (
                <li key={k}>
                  <button className="lnk cmp-p" onClick={() => openItem(i.id, 1, "tec", k)}>
                    {f.t}
                  </button>
                </li>
              ))}
              {i.tec.prob.length > MAX_PROB && (
                <li>
                  <button className="lnk cmp-p" onClick={() => openItem(i.id, 1, "tec")}>
                    y {i.tec.prob.length - MAX_PROB} más →
                  </button>
                </li>
              )}
            </ul>
          ) : (
            <NA t="—" />
          ),
        ),
        its.map((i) => i.tec.prob.map((f) => f.t).join("|")),
      );
      const delEquipo = its.map((i) => titulos("problemas", i));
      if (delEquipo.some((l) => l.length)) fila("Cargados por el equipo", delEquipo.map((x) => <Lista items={x} />), delEquipo.map((x) => x.join("|")));
    },
  };

  const orden = ORDEN_SECS[S.role];
  if (ver === "todo") {
    bloques.general();
    orden.forEach((k) => bloques[k]());
  } else bloques[ver]();

  /* Con "solo diferencias" se ocultan las filas iguales y las secciones que quedan vacías */
  const visibles = filas.filter((r, k) => {
    if (!r.sec) return !soloDif || r.diff;
    const resto = filas.slice(k + 1);
    const fin = resto.findIndex((x) => x.sec);
    return (fin < 0 ? resto : resto.slice(0, fin)).some((x) => !soloDif || x.diff);
  });
  const mezcla = new Set(its.map((i) => i.ic)).size > 1;
  const nombreSec = (k) => (k === "general" ? "General" : SECS[k]);

  return (
    <>
      {nav}
      <div className="cmphead">
        <h1 className="ttl" style={{ margin: 0 }}>
          Comparar {its.length} modelos
        </h1>
        <label className="sw">
          <input type="checkbox" checked={soloDif} onChange={(e) => setSoloDif(e.target.checked)} />
          <span></span>Mostrar solo diferencias
        </label>
      </div>
      <div className="cmp-bar">
        <div className="lchips cmp-ver" role="group" aria-label="Qué comparar">
          <button aria-pressed={ver === "todo"} onClick={() => setVer("todo")}>
            Todo
          </button>
          {orden.map((k) => (
            <button key={k} aria-pressed={ver === k} onClick={() => setVer(k)}>
              {SECS[k]}
            </button>
          ))}
        </div>
        <div className="cmp-acc">
          <SumarModelo its={its} />
          <button className="lnk" onClick={() => setCmp([])}>
            Vaciar la comparación
          </button>
        </div>
      </div>
      {mezcla && (
        <div className="infobox" style={{ marginBottom: 12 }}>
          Estás comparando equipos de distinto tipo: algunas filas no tienen equivalente.
        </div>
      )}
      <div className="cmpwrap">
        <table className="cmp" style={{ "--n": its.length }}>
          <thead>
            <tr>
              <th className="lc"></th>
              {its.map((i) => (
                <th key={i.id}>
                  <Ico k={i.ic} color={CATS[i.cat].color} />
                  <div className="ce">{i.equipo}</div>
                  <div className="cm">{i.modelo}</div>
                  <div className="cb">
                    {i.marca} <Badge st={i.st} />
                  </div>
                  <div className="cs">
                    {carpetasDe(i).length} {carpetasDe(i).length === 1 ? "carpeta" : "carpetas"} · {i.tec.prob.length} {i.tec.prob.length === 1 ? "problema" : "problemas"}
                  </div>
                  <div className="ca">
                    <button className="lnk" onClick={() => openItem(i.id)}>
                      Ver ficha
                    </button>
                    <button className="lnk" onClick={() => toggleCmp(i.id)}>
                      Quitar
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((r, k) =>
              r.sec ? (
                <tr className="sec" key={k}>
                  <td colSpan={its.length + 1}>{nombreSec(r.sec)}</td>
                </tr>
              ) : (
                <tr className={r.diff ? "diff" : ""} key={k}>
                  <td className="lc">
                    {r.label}
                    {r.diff && <span className="dt" title="Difiere entre modelos"></span>}
                  </td>
                  {r.cells.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ),
            )}
            {!visibles.length && (
              <tr>
                <td colSpan={its.length + 1} className="cmp-igual">
                  En lo que elegiste, estos modelos no tienen diferencias.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="note">
        Las filas con punto naranja cambian entre modelos. Los documentos se abren en el Drive y los problemas, en la ficha de Servicio técnico. "Sin dato" = esa información todavía no está
        en la ficha.
      </p>
    </>
  );
}
