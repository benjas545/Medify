/* Catálogo Medify · pestañas comerciales: "Para vender" (battlecard) y "Especificaciones"
   Para vender = la conversación con el cliente: qué preguntar, qué destacar, cómo responder y qué cerrar.
   Cada sección se puede completar o corregir desde la página (ver src/components/Aportes.jsx).
   Especificaciones = los datos técnicos: specs, datos que pide el cliente (Notion) y documentación completa. */
import { useApp } from "../../store.jsx";
import { ACC_TIPO, SALES, comFacts, salesKey } from "../../data/ventas.js";
import MediaVenta from "../../components/MediaVenta.jsx";
import { Agregar, Editable, useSeccion } from "../../components/Aportes.jsx";
import { Ext, Gl, NoteBox } from "../../components/ui.jsx";

/* Ítems base de una lista: de la guía del tipo de equipo ("tipo") o propios del modelo ("modelo") */
const deTipo = (list) => (list || []).map((x) => ({ clave: x, titulo: x, fuente: "tipo" }));
const deModelo = (list) => (list || []).map((x) => ({ clave: x, titulo: x, fuente: "modelo" }));
const paresDe = (list, fuente) => (list || []).map((o) => ({ clave: o[0], titulo: o[0], texto: o[1], fuente }));

/* Lista con tilde (preguntas, qué destacar, antes de cerrar), editable ítem por ítem */
function Lista({ seccion, i, base, cls, mark }) {
  const { lista } = useSeccion(seccion, i, base);
  return (
    <>
      {lista.length > 0 && (
        <ul className={"checks " + cls}>
          {lista.map((e) => (
            <li key={e.clave}>
              <i>{mark}</i>
              <span>
                <Editable seccion={seccion} i={i} e={e}>
                  <Gl text={e.titulo} />
                </Editable>
              </span>
            </li>
          ))}
        </ul>
      )}
      <Agregar seccion={seccion} i={i} />
    </>
  );
}

const N = ({ n }) => <span className="sp-n">{n}</span>;

export function SalesTab({ i }) {
  const { set } = useApp();
  const P = SALES[salesKey(i)] || { p: "", d: [], v: [], o: [], r: [] };
  const c = i.com;
  const sd = i.tec.sd || [];
  const has = (k) => sd.some((x) => x[0] === k);
  const facts = comFacts(i).length;
  const specs = c.specs.length;

  const resumen = useSeccion("resumen", i, [{ clave: c.pitch || P.p, titulo: c.pitch || P.p, fuente: c.pitch ? "modelo" : "tipo" }]);
  /* Lo que dice o pregunta el cliente: objeciones de la guía + preguntas propias del modelo */
  const objeciones = useSeccion("objeciones", i, [...paresDe(P.o, "tipo"), ...paresDe(c.faq, "modelo")]);
  /* Accesorios: los que valen para todo el tipo de equipo (ACC_TIPO, ej. el chaleco) y los propios del modelo */
  const accesorios = useSeccion("accesorios", i, [
    ...(ACC_TIPO[i.ic] || []).map((a) => ({ clave: a.t, titulo: a.t, importante: Boolean(a.importante), link: a.link || "", fuente: "tipo" })),
    ...deModelo(c.acc),
  ]);

  return (
    <>
      <div className="sp-hero box">
        <div className="sp-k">En pocas palabras</div>
        {resumen.lista.map((e) => (
          <p className="sp-pitch" key="pitch">
            <Editable seccion="resumen" i={i} e={e}>
              <Gl text={e.titulo} />
            </Editable>
          </p>
        ))}
        {c.para && (
          <p className="sp-para">
            <b>Ideal para:</b> <Gl text={c.para} />
          </p>
        )}
        {(facts > 0 || specs > 0) && (
          <button className="lnk sp-go" onClick={() => set({ tab: 1 })}>
            {facts > 0 ? `Ver los datos técnicos que suele pedir el cliente (${facts}) →` : "Ver las especificaciones →"}
          </button>
        )}
      </div>
      <MediaVenta i={i} />
      <div className="two">
        <div className="box">
          <h3>
            <N n={1} />
            Preguntá para entender la necesidad
          </h3>
          <Lista seccion="preguntas" i={i} base={deTipo(P.d)} cls="sp-q" mark="?" />
        </div>
        <div className="box">
          <h3>
            <N n={2} />
            Qué destacar
          </h3>
          <Lista seccion="destacar" i={i} base={[...deModelo(c.dif), ...deTipo(P.v)]} cls="ck" mark="✓" />
        </div>
      </div>
      {(objeciones.lista.length > 0 || objeciones.activo) && (
        <div className="box">
          <h3>
            <N n={3} />
            Si el cliente dice o pregunta…
          </h3>
          <div className="sp-obj">
            {objeciones.lista.map((e) => (
              <div className="sp-o" key={e.clave}>
                <Editable seccion="objeciones" i={i} e={e}>
                  <div className="sp-oq">«{e.titulo}»</div>
                  <div className="sp-oa">
                    <Gl text={e.texto} />
                  </div>
                </Editable>
              </div>
            ))}
          </div>
          <Agregar seccion="objeciones" i={i} />
        </div>
      )}
      <div className="two">
        <div className="box">
          <h3>Antes de cerrar, confirmá</h3>
          <Lista seccion="cerrar" i={i} base={[...deModelo(c.req), ...deTipo(P.r)]} cls="al" mark="!" />
          {(accesorios.lista.length > 0 || accesorios.activo) && (
            <>
              <p className="sp-sub">Accesorios para sumar a la propuesta</p>
              {accesorios.lista.length > 0 && (
                <div className="chips">
                  {accesorios.lista.map((e) => (
                    <span className={"chip" + (e.importante ? " chip-imp" : "")} key={e.clave}>
                      <Editable seccion="accesorios" i={i} e={e}>
                        {e.importante && <b className="imp">Importante</b>}
                        {e.link ? (
                          <Ext href={e.link} className="chip-link">
                            {e.titulo} ↗
                          </Ext>
                        ) : (
                          e.titulo
                        )}
                      </Editable>
                    </span>
                  ))}
                </div>
              )}
              <Agregar seccion="accesorios" i={i} texto="+ Agregar accesorio" />
            </>
          )}
        </div>
        <div className="box">
          <h3>Respaldo de Medify</h3>
          <ul className="checks ck">
            <li>
              <i>✓</i>
              <span>Servicio técnico propio de Medify{i.tec.prob.length ? ", con registro de soluciones para este equipo" : ""}.</span>
            </li>
            {has("inst") && (
              <li>
                <i>✓</i>
                <span>Instalación guiada por servicio técnico.</span>
              </li>
            )}
            {has("cap") && (
              <li>
                <i>✓</i>
                <span>Capacitación para el equipo del cliente.</span>
              </li>
            )}
            {(has("man") || has("ds")) && (
              <li>
                <i>✓</i>
                <span>Manual{has("ds") ? " y datasheet" : ""} del proveedor para responder dudas técnicas.</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export function SpecsTab({ i }) {
  const c = i.com;
  const facts = comFacts(i);
  const man = (i.tec.sd || []).filter((x) => ["man", "ds", "gen", "st"].includes(x[0]));
  return (
    <>
      {c.specs.length > 0 && (
        <div className="box">
          <h3>Especificaciones</h3>
          <table>
            <tbody>
              {c.specs.map((x, k) => (
                <tr key={k}>
                  <td>{x[0]}</td>
                  <td>
                    <Gl text={x[1]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {facts.length > 0 && (
        <div className="box">
          <h3>Datos que suele pedir el cliente</h3>
          <p className="note">Respuestas confirmadas en el registro del Notion: compatibilidades, capacidades y especificaciones.</p>
          <div className="sp-facts">
            {facts.map((f, k) => (
              <details className="sp-f" key={k}>
                <summary>{f.t}</summary>
                <div>
                  {f.s.length > 1 ? (
                    <ul>
                      {f.s.map((x, j) => (
                        <li key={j}>
                          <Gl text={x} />
                        </li>
                      ))}
                    </ul>
                  ) : f.s.length ? (
                    <p>
                      <Gl text={f.s[0]} />
                    </p>
                  ) : (
                    <p className="note">El dato está en una captura o video de la página de Notion.</p>
                  )}
                  {f.url && <Ext href={f.url}>Ver en Notion</Ext>}
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
      {!c.specs.length && !facts.length && !man.length && (
        <NoteBox>Todavía no hay especificaciones cargadas para este modelo. Pedíselas a servicio técnico antes de responderle al cliente.</NoteBox>
      )}
      {man.length > 0 && (
        <div className="box">
          <h3>{c.specs.length || facts.length ? "Especificaciones completas" : "Especificaciones"}</h3>
          <p className="note">
            {c.specs.length || facts.length ? "Están en el manual o la documentación del proveedor:" : "Las de este modelo están en el manual o la documentación del proveedor:"}
          </p>
          <div className="sp-links">
            {man.map((x, k) => (
              <Ext className="btn2 drv" href={x[2]} key={k}>
                {x[1]}
              </Ext>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
