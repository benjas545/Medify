/* Catálogo Medify · índice lateral fijo: líneas → tipos de equipo → modelos, con buscador propio */
import { useEffect, useRef, useState } from "react";
import { useApp } from "../store.jsx";
import { CATS, GORD, GRP, ITEMS, CAT_OF, byId, byCatalogOrder, norm, toCat, toGrp } from "../lib/catalogo.js";
import { Chev } from "./ui.jsx";

export default function SideIndex() {
  const { S, go } = useApp();
  const [q, setQ] = useState("");
  const [openCats, setOpenCats] = useState({}); // abierto/cerrado a mano, por línea
  const [openGrps, setOpenGrps] = useState({}); // abierto/cerrado a mano, por tipo de equipo
  const body = useRef(null);

  const cur = S.view === "item" ? byId(S.id) : null;
  const cc = cur ? cur.cat : S.view === "cat" ? S.cat : null;
  const cg = cur ? cur.ic : S.view === "cat" ? S.grp : null;

  const openModel = (id) => go({ view: "item", id, tab: S.view === "item" ? S.tab : 0 });

  /* Deja a la vista el modelo actual si quedó fuera del área visible */
  useEffect(() => {
    const sb = body.current;
    const on = sb && sb.querySelector(".sm.on");
    if (on && (on.offsetTop < sb.scrollTop || on.offsetTop > sb.scrollTop + sb.clientHeight - 40)) sb.scrollTop = on.offsetTop - sb.clientHeight / 2;
  }, [S.id, S.view]);

  const modelLink = (i) => (
    <li key={i.id}>
      <button className={"sm" + (cur && cur.id === i.id ? " on" : "")} onClick={() => openModel(i.id)}>
        <span>{i.modelo}</span>
        <small>{i.marca === "Marca a confirmar" ? "" : i.marca}</small>
      </button>
    </li>
  );

  const nq = norm(q).trim();
  let content;
  if (nq) {
    const hits = ITEMS.filter((i) => i.st !== "pend" && norm(i.marca + " " + i.modelo + " " + i.equipo + " " + GRP[i.ic]).includes(nq)).sort(byCatalogOrder);
    content = hits.length ? (
      <ul className="sl">
        {hits.map(modelLink)}
      </ul>
    ) : (
      <p className="snone">Ningún modelo coincide.</p>
    );
  } else {
    content = Object.keys(CATS).map((k) => {
      const c = CATS[k];
      const its = ITEMS.filter((i) => i.cat === k);
      const gs = GORD.filter((g) => its.some((i) => i.ic === g));
      const open = openCats[k] !== undefined ? openCats[k] : k === cc;
      return (
        <div className={"sc" + (open ? " open" : "")} key={k}>
          <div className="srow">
            <button
              className={"sch" + (k === cc && !cg ? " on" : "")}
              onClick={() => {
                setOpenCats((o) => ({ ...o, [k]: true }));
                go(toCat(k));
              }}
            >
              <span className="dot" style={{ background: c.color }}></span>
              {c.name}
            </button>
            <button className="stg" aria-expanded={open} aria-label={(open ? "Cerrar " : "Abrir ") + c.name} onClick={() => setOpenCats((o) => ({ ...o, [k]: !open }))}>
              <Chev open={open} />
            </button>
          </div>
          {open && (
            <ul className="sg">
              {gs.map((g) => {
                const gi = its.filter((i) => i.ic === g && i.st !== "pend").sort(byCatalogOrder);
                const gOpen = openGrps[g] !== undefined ? openGrps[g] : g === cg;
                return (
                  <li key={g}>
                    <div className="srow">
                      <button
                        className={"sgh" + (g === cg && !cur ? " on" : "")}
                        onClick={() => {
                          setOpenGrps((o) => ({ ...o, [g]: true }));
                          go(toGrp(CAT_OF[g], g));
                        }}
                      >
                        <span>{GRP[g]}</span>
                        <small>{gi.length || "—"}</small>
                      </button>
                      {gi.length ? (
                        <button className="stg" aria-expanded={gOpen} aria-label={(gOpen ? "Cerrar " : "Abrir ") + GRP[g]} onClick={() => setOpenGrps((o) => ({ ...o, [g]: !gOpen }))}>
                          <Chev open={gOpen} />
                        </button>
                      ) : (
                        <span className="stg"></span>
                      )}
                    </div>
                    {gOpen && gi.length > 0 && (
                      <ul className="sl">
                        {gi.map(modelLink)}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      );
    });
  }

  return (
    <aside className="side" aria-label="Índice de productos">
      <div className="sin">
        <div className="stt">Índice</div>
        <input type="search" id="sideq" placeholder="Buscar modelo o marca" value={q} autoComplete="off" onChange={(e) => setQ(e.target.value)} />
        <div className="sbody" ref={body}>
          {content}
        </div>
      </div>
    </aside>
  );
}
