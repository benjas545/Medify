/* Catálogo Medify · ficha de un modelo: encabezado, pestañas según el área y modelo anterior/siguiente */
import { useEffect } from "react";
import { useApp } from "../store.jsx";
import { CATS, GRP, HOME, ITEMS, TABS, byCatalogOrder, byId, tint, toCat, toGrp } from "../lib/catalogo.js";
import { comFacts, mediaDe } from "../data/ventas.js";
import { cuantosDe, specsDe } from "../lib/bases.js";
import { PageNav } from "../components/Layout.jsx";
import { Badge, Ext, FolderIc, Ico, NoInfo } from "../components/ui.jsx";
import { SalesTab, SpecsTab } from "./tabs/SalesTabs.jsx";
import DriveTab from "./tabs/DriveTab.jsx";
import ProblemsTab from "./tabs/ProblemsTab.jsx";
import MarketingTab from "./tabs/MarketingTab.jsx";
import ProcesosTab from "./tabs/ProcesosTab.jsx";
import { estadoDe, leerUnidad } from "../lib/oficina.js";

/* Servicio técnico: aviso si hay unidades de este modelo en la oficina, con link a la pantalla Oficina */
function EnOficina({ i }) {
  const { material, go } = useApp();
  const u = material.items.filter((m) => m.seccion === "oficina" && m.accion === "agregar" && m.equipo === i.id).map((m) => leerUnidad(m.texto).estado).filter((k) => k !== "salio");
  if (!u.length) return null;
  const estados = [...new Set(u)].map((k) => estadoDe(k).nombre.toLowerCase()).join(", ");
  return (
    <div className="ofi-aviso">
      <span>
        <b>
          {u.length === 1 ? "Hay 1 unidad" : `Hay ${u.length} unidades`} en la oficina
        </b>{" "}
        ({estados})
      </span>
      <button type="button" className="lnk" onClick={() => go({ view: "oficina" })}>
        Ver en Oficina ›
      </button>
    </div>
  );
}

/* Número que se muestra al lado del nombre de cada pestaña */
function tabCount(i, role, k, material) {
  if (role === "com")
    return [mediaDe(i).length, specsDe(i, material).length + comFacts(i).length, (i.tec.sd || []).length, cuantosDe("marketing", i, material), cuantosDe("procesosCom", i, material)][k];
  return [(i.tec.sd || []).length, i.tec.prob.length, cuantosDe("procesosTec", i, material)][k];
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
  const { S, set, go, addRecent, cmp, toggleCmp, material } = useApp();
  const i = byId(S.id);
  const c = CATS[i.cat];
  const T = TABS[S.role];
  const tab = S.tab < T.length ? S.tab : 0;

  useEffect(() => addRecent(i.id), [i.id, addRecent]);
  /* La consulta abierta desde el buscador se abre una sola vez */
  const openK = S.faqK;
  useEffect(() => {
    if (openK != null) set({ faqK: null });
  }, [openK, set]);

  const grpDest = toGrp(i.cat, i.ic);
  const sib = ITEMS.filter((x) => x.ic === i.ic && x.st !== "pend").sort(byCatalogOrder);
  const sk = sib.indexOf(i);
  const pv = sib[sk - 1], nx = sib[sk + 1];

  const panels =
    S.role === "com"
      ? [() => <SalesTab i={i} />, () => <SpecsTab i={i} />, () => <DriveTab i={i} comercial />, () => <MarketingTab i={i} />, () => <ProcesosTab i={i} area="com" />]
      : [() => <DriveTab i={i} />, () => <ProblemsTab i={i} openK={openK} />, () => <ProcesosTab i={i} area="tec" />];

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
          {i.chips.length > 0 && (
            <div className="chips">
              {i.chips.map((x) => (
                <span className="chip" key={x}>
                  {x}
                </span>
              ))}
            </div>
          )}
          <div className="hact">
            {i.drive && (
              <Ext className="btn2 drv" href={i.drive}>
                <FolderIc />
                Carpeta en el Drive
              </Ext>
            )}
            {i.st !== "pend" && (
              <button className={"btn2 cmpb" + (cmp.includes(i.id) ? " on" : "")} aria-pressed={cmp.includes(i.id)} onClick={() => toggleCmp(i.id)}>
                {cmp.includes(i.id) ? "✓ En la comparación" : "+ Comparar"}
              </button>
            )}
          </div>
        </div>
      </section>

      {S.role === "tec" && <EnOficina i={i} />}
      {i.st === "pend" ? (
        <PendingBox i={i} role={S.role} />
      ) : (
        <>
          <div className={"tabs" + (T.length > 3 ? " tabs-n" : "")} role="tablist">
            {T.map((t, k) => {
              const n = tabCount(i, S.role, k, material);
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
