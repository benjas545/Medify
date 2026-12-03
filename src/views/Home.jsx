/* Catálogo Medify · inicio: "Elegí la línea de producto" y "Todos los equipos" (tabla con buscador) */
import { useApp } from "../store.jsx";
import { CATS, ITEMS, byId, lineOrder, toCat } from "../lib/catalogo.js";
import { IDX, bestField, queryWords, snippetParts, wordHit } from "../lib/buscador.js";
import { Arrow, Badge, Ico, SearchIc } from "../components/ui.jsx";
import { CmpCheck } from "../components/ModelCard.jsx";

function Lines({ order }) {
  const { go, openItem, recent } = useApp();
  return (
    <>
      <div className="cgrid">
        {order.map((k) => {
          const c = CATS[k];
          const cnt = ITEMS.filter((i) => i.cat === k).length;
          return (
            <button className="cat" key={k} onClick={() => go(toCat(k))}>
              <Ico k={c.ic} color={c.color} />
              <span>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </span>
              <span className="foot">
                <span>
                  {cnt} {cnt === 1 ? "ficha" : "fichas"}
                </span>
                <span className="go">
                  <Arrow />
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {recent.length > 0 && (
        <div className="sect">
          <h2>Vistos recientemente</h2>
          <div className="recent">
            {recent.map((id) => {
              const i = byId(id);
              return (
                <button key={id} onClick={() => openItem(id)}>
                  <Ico k={i.ic} color={CATS[i.cat].color} />
                  <span>
                    <b>{i.modelo}</b>
                    <small>{i.equipo}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

const LINE_POS = { tra: 0, img: 1, sop: 2, cir: 3, mob: 4, odo: 5, lab: 6, oft: 7, disc: 8 };
const ST_ORDER = "realtecejpend";

function AllTable({ order }) {
  const { S, set, openItem } = useApp();
  const words = queryWords(S.hq);
  const list = IDX.filter(({ i }) => S.hline === "all" || i.cat === S.hline)
    .map(({ i, f }) => {
      if (!words.length) return { i, best: null };
      if (!words.every((w) => f.some((x) => wordHit(w, x.n)))) return null;
      const nameHit = words.every((w) => wordHit(w, f[0].n));
      return { i, best: nameHit ? null : bestField(f, words, S.role) };
    })
    .filter(Boolean)
    .sort((a, b) => LINE_POS[a.i.cat] - LINE_POS[b.i.cat] || ST_ORDER.indexOf(a.i.st) - ST_ORDER.indexOf(b.i.st));

  const open = (i, best) => (best ? openItem(i.id, best.tab, best.role || S.role, best.k) : openItem(i.id, 0, S.role));

  return (
    <>
      <div className="lchips">
        <button aria-pressed={S.hline === "all"} onClick={() => set({ hline: "all" })}>
          Todas las líneas
        </button>
        {order.map((k) => (
          <button key={k} aria-pressed={S.hline === k} onClick={() => set({ hline: k })}>
            <i style={{ background: CATS[k].color }}></i>
            {CATS[k].name}
          </button>
        ))}
      </div>
      <div className="tbl">
        <div className="thd">
          <span>Modelo</span>
          <span>Línea</span>
          <span>Tipo de equipo</span>
          <span>Características</span>
          <span>Estado</span>
          <span>Comparar</span>
        </div>
        <div>
          {list.length ? (
            list.map(({ i, best }) => {
              const c = CATS[i.cat];
              const pend = i.st === "pend";
              return (
                <div className={"trw" + (pend ? " pend" : "")} key={i.id}>
                  <div>
                    <button className="tmain" onClick={() => open(i, best)}>
                      <Ico k={i.ic} color={c.color} />
                      <span>
                        <b>{pend ? i.equipo : i.modelo}</b>
                        <small>{pend ? "Marcas y modelos por cargar" : i.marca}</small>
                      </span>
                    </button>
                  </div>
                  <span>
                    <span className="lpill">{c.name}</span>
                  </span>
                  <span className="tt">{i.equipo}</span>
                  <span className="pills">
                    {i.chips.length ? (
                      i.chips.slice(0, 4).map((x) => (
                        <span className="chip" key={x}>
                          {x}
                        </span>
                      ))
                    ) : (
                      <span className="na">—</span>
                    )}
                  </span>
                  <span>
                    <Badge st={i.st} />
                  </span>
                  <span className="tcmp">{pend ? <span className="na">—</span> : <CmpCheck i={i} label={false} />}</span>
                  {best && (
                    <button className="found" onClick={() => open(i, best)}>
                      <b>
                        Encontrado en {best.where}
                        {best.role && best.role !== S.role ? ` · ${best.role === "tec" ? "Servicio técnico" : "Comercial"}` : ""}:
                      </b>{" "}
                      {snippetParts(best.txt, S.hq).map(([t, m], k) => (m ? <mark key={k}>{t}</mark> : t))}
                    </button>
                  )}
                </div>
              );
            })
          ) : (
            <div className="empty-row">Ningún equipo coincide con "{S.hq}". Probá con otra palabra o elegí "Todas las líneas".</div>
          )}
        </div>
      </div>
      <p className="note">
        El buscador mira el nombre, las características y el contenido de cada ficha (especificaciones, preguntas del cliente, problemas, manuales). Entiende sinónimos y errores de tipeo.
      </p>
    </>
  );
}

export default function Home() {
  const { S, set } = useApp();
  const order = lineOrder(S.role);
  return (
    <>
      <div className="hometabs">
        <div className="ht" role="tablist" aria-label="Cómo querés buscar">
          <button role="tab" aria-selected={S.homeTab === "lines"} onClick={() => set({ homeTab: "lines" })}>
            Elegí la línea de producto
          </button>
          <button role="tab" aria-selected={S.homeTab === "all"} onClick={() => set({ homeTab: "all" })}>
            Todos los equipos <span className="n">{ITEMS.length}</span>
          </button>
        </div>
        <div className="hsearch">
          <SearchIc />
          <label htmlFor="hq" style={{ position: "absolute", left: -9999 }}>
            Filtrar equipos
          </label>
          <input
            id="hq"
            type="search"
            autoComplete="off"
            placeholder="Buscá equipo, marca, característica o tema"
            value={S.hq}
            onChange={(e) => set({ hq: e.target.value, homeTab: "all" })}
          />
        </div>
      </div>
      {S.homeTab === "lines" ? <Lines order={order} /> : <AllTable order={order} />}
    </>
  );
}
