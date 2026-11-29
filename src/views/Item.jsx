/* Catálogo Medify · ficha de un modelo: encabezado, pestañas según el área y modelo anterior/siguiente */
import { useEffect } from "react";
import { useApp } from "../store.jsx";
import { CATS, GRP, HOME, ITEMS, TABS, byBrandModel, byId, noCmp, tint, toCat, toGrp } from "../lib/catalogo.js";
import { comFacts } from "../data/ventas.js";
import { PageNav } from "../components/Layout.jsx";
import { Badge, Ext, FolderIc, Gl, Ico, NoInfo } from "../components/ui.jsx";
import { SalesTab, SpecsTab } from "./tabs/SalesTabs.jsx";
import DriveTab from "./tabs/DriveTab.jsx";
import ProblemsTab from "./tabs/ProblemsTab.jsx";

/* Número que se muestra al lado del nombre de cada pestaña */
function tabCount(i, role, k) {
  if (role === "com") return [0, i.com.specs.length + comFacts(i).length, (i.tec.sd || []).length][k];
  return [(i.tec.sd || []).length, i.tec.prob.length][k];
}

function PendingBox({ i, role }) {
  const c = CATS[i.cat];
  return (
    <div className="box empty" style={{ marginTop: 22 }}>
      <svg viewBox="0 0 90 90" aria-hidden="true">
        <rect x="14" y="22" width="62" height="52" rx="8" fill={tint(c.color)} stroke={c.color} strokeWidth="2" />
        <path d="M14 36h62" stroke={c.color} strokeWidth="2" />
        <circle cx="45" cy="56" r="9" fill="none" stroke={c.color} strokeWidth="2" strokeDasharray="4 3" />
      </svg>
      <h3>Esta ficha todavía no tiene datos</h3>
      <p className="note" style={{ margin: 0 }}>
        Se completa con la información del Drive de Medify:
      </p>
      {role === "com" ? (
        <ul>
          <li>Marcas y modelos que vende Medify</li>
          <li>Descripción, especificaciones y diferenciales</li>
          <li>Qué confirmar antes de vender y preguntas del cliente</li>
          <li>Folletos</li>
        </ul>
      ) : (
        <ul>
          <li>Manuales de usuario, servicio e instalación</li>
          <li>Capacitaciones</li>
          <li>Problemas frecuentes del registro de Notion</li>
        </ul>
      )}
    </div>
  );
}

export default function Item() {
  const { S, set, go, cmp, toggleCmp, addRecent } = useApp();
  const i = byId(S.id);
  const c = CATS[i.cat];
  const T = TABS[S.role];
  const tab = S.tab < T.length ? S.tab : 0;
  const inC = cmp.includes(i.id);

  useEffect(() => addRecent(i.id), [i.id, addRecent]);
  /* La consulta abierta desde el buscador se abre una sola vez */
  const openK = S.faqK;
  useEffect(() => {
    if (openK != null) set({ faqK: null });
  }, [openK, set]);

  const grpDest = toGrp(i.cat, i.ic);
  const sib = ITEMS.filter((x) => x.ic === i.ic && x.st !== "pend").sort(byBrandModel);
  const sk = sib.indexOf(i);
  const pv = sib[sk - 1], nx = sib[sk + 1];

  const panels =
    S.role === "com"
      ? [() => <SalesTab i={i} />, () => <SpecsTab i={i} />, () => <DriveTab tec={i.tec} />]
      : [() => <DriveTab tec={i.tec} />, () => <ProblemsTab tec={i.tec} openK={openK} />];

  return (
    <>
      <PageNav back={["Volver a " + GRP[i.ic], grpDest]} trail={[["Inicio", HOME], [c.name, toCat(i.cat)], [GRP[i.ic], grpDest], [i.modelo, null]]} />
      <section className="phead">
        <Ico k={i.ic} color={c.color} />
        <div>
          <div className="eq" style={{ color: c.color }}>
            {i.equipo}
          </div>
          <h1>{i.modelo}</h1>
          <div className="meta">
            <span>{i.marca}</span>
            <Badge st={i.st} />
            {i.tec.sdNone && <NoInfo />}
          </div>
          {i.com && i.com.pitch && (
            <p className="lead">
              <Gl text={i.com.pitch} />
            </p>
          )}
          {i.chips.length > 0 && (
            <div className="chips">
              {i.chips.map((x) => (
                <span className="chip" key={x}>
                  {x}
                </span>
              ))}
            </div>
          )}
          {(!noCmp(i) || i.drive) && (
            <div className="hact">
              {i.drive && (
                <Ext className="btn2 drv" href={i.drive}>
                  <FolderIc />
                  Carpeta en el Drive
                </Ext>
              )}
              {!noCmp(i) && (
                <button className={"btn2" + (inC ? " on" : "")} onClick={() => toggleCmp(i.id)}>
                  {inC ? "✓ En la comparación" : "+ Agregar a comparar"}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {i.st === "pend" ? (
        <PendingBox i={i} role={S.role} />
      ) : (
        <>
          <div className="tabs" role="tablist">
            {T.map((t, k) => {
              const n = tabCount(i, S.role, k);
              return (
                <button key={k} role="tab" aria-selected={k === tab} onClick={() => set({ tab: k })}>
                  {t}
                  {n ? <span className="n">{n}</span> : null}
                </button>
              );
            })}
          </div>
          {/* key: al cambiar de modelo o pestaña, el panel arranca de cero (filtros, consultas abiertas) */}
          <div className="panel" role="tabpanel" key={i.id + S.role + tab}>
            {panels[tab]()}
          </div>
          <p className="note">Las palabras subrayadas con puntos se pueden tocar para ver qué significan.</p>
        </>
      )}

      {sib.length > 1 && sk >= 0 && (
        <nav className="pnext" aria-label="Otros modelos">
          {pv ? (
            <button className="pn" onClick={() => go({ view: "item", id: pv.id, tab: S.tab })}>
              <small>← Modelo anterior</small>
              <b>
                {pv.marca} {pv.modelo}
              </b>
            </button>
          ) : (
            <span></span>
          )}
          <span className="pnc">
            {sk + 1} de {sib.length} en {GRP[i.ic]}
          </span>
          {nx ? (
            <button className="pn nx" onClick={() => go({ view: "item", id: nx.id, tab: S.tab })}>
              <small>Modelo siguiente →</small>
              <b>
                {nx.marca} {nx.modelo}
              </b>
            </button>
          ) : (
            <span></span>
          )}
        </nav>
      )}
    </>
  );
}
