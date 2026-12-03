/* Catálogo Medify · tarjeta de un modelo en la lista de su tipo de equipo, y casilla "Comparar" */
import { useApp } from "../store.jsx";
import { CATS } from "../lib/catalogo.js";
import { Badge, Chips, Ico, NoInfo } from "./ui.jsx";

/* Casilla para sumar o sacar el modelo de la comparación. label=false: sin texto visible (tabla "Todos los equipos") */
export function CmpCheck({ i, label }) {
  const { cmp, toggleCmp } = useApp();
  return (
    <label className="cmpl">
      <input type="checkbox" checked={cmp.includes(i.id)} onChange={() => toggleCmp(i.id)} />
      {label === false ? <span className="vh">Comparar {i.modelo}</span> : "Comparar"}
    </label>
  );
}

export default function ModelCard({ i }) {
  const { openItem } = useApp();
  const c = CATS[i.cat];
  const pend = i.st === "pend";
  return (
    <div className={"mcard" + (pend ? " pend" : "")}>
      <button className="mopen" onClick={() => openItem(i.id)}>
        <span className="band" style={{ background: pend ? "var(--line)" : c.color }}></span>
        <span className="in">
          <span className="hd">
            <Ico k={i.ic} color={c.color} />
            <span style={{ flex: 1 }}>
              <span className="eq">{i.equipo}</span>
              <h3>{i.modelo}</h3>
              <span className="br">{i.marca}</span>
              {i.tec.sdNone && <NoInfo style={{ marginTop: 8 }} />}
            </span>
          </span>
          <Chips list={i.chips} />
        </span>
      </button>
      <div className="ft">
        <Badge st={i.st} />
        {pend ? <span className="pendt">Ver qué falta</span> : <CmpCheck i={i} />}
      </div>
    </div>
  );
}
