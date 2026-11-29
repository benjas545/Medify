/* Catálogo Medify · línea de producto → tipos de equipo → modelos (con filtro por marca y características) */
import { useApp } from "../store.jsx";
import { CATS, GORD, GRP, HOME, ITEMS, byBrandModel } from "../lib/catalogo.js";
import { PageNav } from "../components/Layout.jsx";
import ModelCard from "../components/ModelCard.jsx";
import { Ico } from "../components/ui.jsx";

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export default function Category() {
  const { S, go, set } = useApp();
  const c = CATS[S.cat];
  const all = ITEMS.filter((i) => i.cat === S.cat);
  const grps = GORD.filter((g) => all.some((i) => i.ic === g));
  /* Si la línea tiene un solo tipo de equipo, se entra directo a él */
  const grp = S.grp || (grps.length === 1 ? grps[0] : null);

  if (!grp) {
    return (
      <>
        <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], [c.name, null]]} />
        <section className="cathead" style={{ borderLeft: `6px solid ${c.color}` }}>
          <Ico k={c.ic} color={c.color} />
          <div>
            <h1>{c.name}</h1>
            <p>{c.desc}</p>
          </div>
        </section>
        <h2 className="gtitle">Elegí el tipo de equipo</h2>
        <div className="grpgrid">
          {grps.map((g) => {
            const real = all.filter((i) => i.ic === g && i.st !== "pend");
            const brands = [...new Set(real.map((i) => i.marca).filter((m) => m !== "Marca a confirmar"))];
            return (
              <button className="grpcard" key={g} onClick={() => go({ grp: g, filter: "all", feats: [] })}>
                <Ico k={g} color={c.color} />
                <span className="gn">{GRP[g]}</span>
                <span className="gc">{real.length ? plural(real.length, "modelo", "modelos") : "Modelos por cargar"}</span>
                {brands.length > 0 && <span className="gb">{brands.join(" · ")}</span>}
              </button>
            );
          })}
        </div>
      </>
    );
  }

  const gi = all.filter((i) => i.ic === grp);
  const real = gi.filter((i) => i.st !== "pend");
  const brands = [...new Set(real.map((i) => i.marca))];
  const feats = [...new Set(real.flatMap((i) => i.chips))];
  const list = gi
    .filter((i) => (S.filter === "all" || i.marca === S.filter) && S.feats.every((f) => i.chips.includes(f)))
    .sort((a, b) => (a.st === "pend") - (b.st === "pend") || byBrandModel(a, b));
  const toggleFeat = (f) => set((s) => ({ feats: s.feats.includes(f) ? s.feats.filter((x) => x !== f) : [...s.feats, f] }));

  const nav =
    grps.length > 1 ? (
      <PageNav back={["Volver a " + c.name, { grp: null }]} trail={[["Inicio", HOME], [c.name, { grp: null }], [GRP[grp], null]]} />
    ) : (
      <PageNav back={["Volver al inicio", HOME]} trail={[["Inicio", HOME], [c.name, null]]} />
    );

  return (
    <>
      {nav}
      <section className="cathead" style={{ borderLeft: `6px solid ${c.color}` }}>
        <Ico k={grp} color={c.color} />
        <div>
          <h1>{GRP[grp]}</h1>
          <p>
            {c.name} · {plural(real.length, "modelo", "modelos")}
          </p>
        </div>
      </section>
      <div className="fbox">
        {brands.length > 1 && (
          <div className="frow">
            <span className="fl">Marca</span>
            <div className="filters">
              <button aria-pressed={S.filter === "all"} onClick={() => go({ filter: "all" })}>
                Todas
              </button>
              {brands.map((t) => (
                <button key={t} aria-pressed={S.filter === t} onClick={() => go({ filter: t })}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
        {feats.length > 0 && (
          <div className="frow">
            <span className="fl">Características</span>
            <div className="filters feats">
              {feats.map((f) => (
                <button key={f} aria-pressed={S.feats.includes(f)} onClick={() => toggleFeat(f)}>
                  {f}
                </button>
              ))}
              {S.feats.length > 0 && (
                <button className="lnk" onClick={() => set({ feats: [] })}>
                  Quitar filtros
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {list.length ? (
        <div className="row">
          {list.map((i) => (
            <ModelCard key={i.id} i={i} />
          ))}
        </div>
      ) : (
        <div className="box">
          <p className="note" style={{ margin: 0 }}>
            Ningún modelo cumple todos los filtros. Probá quitando alguno.
          </p>
        </div>
      )}
    </>
  );
}
