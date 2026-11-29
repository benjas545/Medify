/* Catálogo Medify · comparador de hasta 3 modelos, con opción "Mostrar solo diferencias" */
import { useApp } from "../store.jsx";
import { CATS, HOME, byId, norm } from "../lib/catalogo.js";
import { PageNav } from "../components/Layout.jsx";
import { Badge, Ext, Gl, Ico } from "../components/ui.jsx";

const NA = <span className="na">Sin dato</span>;
const Pills = ({ list }) => (
  <div className="pills">
    {list.map((x, k) => (
      <span className="chip" key={k}>
        {x}
      </span>
    ))}
  </div>
);
const List = ({ a }) =>
  a && a.length ? (
    <ul>
      {a.map((x, k) => (
        <li key={k}>
          <Gl text={x} />
        </li>
      ))}
    </ul>
  ) : (
    NA
  );
const txt = (x) => (x ? <Gl text={x} /> : NA);

export default function Compare() {
  const { cmp, setCmp, onlyDiff, setOnlyDiff, openItem } = useApp();
  const its = cmp.map(byId);
  const nav = <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], ["Comparar modelos", null]]} />;

  if (its.length < 2)
    return (
      <>
        {nav}
        <div className="box empty">
          <h3>Elegí al menos dos modelos</h3>
          <p className="note">Tildá "Comparar" en las tarjetas o usá "Agregar a comparar" dentro de una ficha.</p>
        </div>
      </>
    );

  /* Filas: {sec} = título de sección · {label, cells, diff} = fila de datos */
  const rows = [];
  const sec = (t) => rows.push({ sec: t });
  const row = (label, cells, raw) => rows.push({ label, cells, diff: new Set(raw.map((x) => norm(x || ""))).size > 1 });

  sec("General");
  row("Tipo de equipo", its.map((i) => i.equipo), its.map((i) => i.equipo));
  row("Descripción", its.map((i) => txt(i.com.pitch)), its.map((i) => i.com.pitch));
  row("Características", its.map((i) => (i.chips.length ? <Pills list={i.chips} /> : NA)), its.map((i) => i.chips.join("|")));
  sec("Especificaciones");
  const keys = [...new Set(its.flatMap((i) => i.com.specs.map((s) => s[0])))];
  keys.forEach((k) => {
    const v = its.map((i) => {
      const s = i.com.specs.find((x) => x[0] === k);
      return s ? s[1] : null;
    });
    row(k, v.map(txt), v);
  });
  sec("Para vender");
  row("Para quién", its.map((i) => txt(i.com.para)), its.map((i) => i.com.para));
  row("Diferenciales", its.map((i) => <List a={i.com.dif} />), its.map((i) => i.com.dif.join("|")));
  row("Antes de vender", its.map((i) => <List a={i.com.req} />), its.map((i) => i.com.req.join("|")));
  row("Accesorios", its.map((i) => (i.com.acc.length ? <Pills list={i.com.acc} /> : NA)), its.map((i) => i.com.acc.join("|")));
  sec("Servicio técnico");
  row("Consultas en el Notion", its.map((i) => String(i.tec.prob.length)), its.map((i) => String(i.tec.prob.length)));
  row(
    "Carpetas en el Drive",
    its.map((i) =>
      i.tec.sdNone ? (
        <span className="noinfo">Sin info en el Drive</span>
      ) : (i.tec.sd || []).length ? (
        <div className="pills">
          {i.tec.sd.map((x, k) => (
            <Ext className="chip" href={x[2]} key={k}>
              {x[1]}
            </Ext>
          ))}
        </div>
      ) : (
        NA
      ),
    ),
    its.map((i) => (i.tec.sd || []).map((x) => x[1]).join("|") || "none"),
  );

  /* Con "solo diferencias", se ocultan las filas iguales y las secciones que quedan vacías */
  const shown = rows.filter((r, k) => {
    if (r.sec) {
      const next = rows.slice(k + 1);
      const end = next.findIndex((x) => x.sec);
      const block = end < 0 ? next : next.slice(0, end);
      return block.some((x) => !onlyDiff || x.diff);
    }
    return !onlyDiff || r.diff;
  });
  const mixed = new Set(its.map((i) => i.equipo)).size > 1;
  const ej = its.some((i) => i.st === "ej");
  const tec = its.some((i) => i.st === "tec");

  return (
    <>
      {nav}
      <div className="cmphead">
        <h1 className="ttl" style={{ margin: 0 }}>
          Comparar {its.length} modelos
        </h1>
        <label className="sw">
          <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} />
          <span></span>Mostrar solo diferencias
        </label>
      </div>
      {mixed && (
        <div className="infobox" style={{ marginBottom: 12 }}>
          Estás comparando equipos de distinto tipo: algunas filas no tienen equivalente.
        </div>
      )}
      {tec && (
        <div className="infobox" style={{ marginBottom: 12 }}>
          Algunos modelos tienen por ahora solo datos técnicos: su parte comercial aparece como "Sin dato".
        </div>
      )}
      {ej && (
        <div className="warnbox" style={{ marginBottom: 12 }}>
          Hay fichas de ejemplo en la comparación: sus datos no corresponden a productos reales.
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
                  <div className="ca">
                    <button className="lnk" onClick={() => openItem(i.id)}>
                      Ver ficha
                    </button>
                    <button className="lnk" onClick={() => setCmp(cmp.filter((x) => x !== i.id))}>
                      Quitar
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, k) =>
              r.sec ? (
                <tr className="sec" key={k}>
                  <td colSpan={its.length + 1}>{r.sec}</td>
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
          </tbody>
        </table>
      </div>
      <p className="note">Las filas con punto naranja tienen valores distintos entre modelos. "Sin dato" = esa información no está en la ficha.</p>
    </>
  );
}
