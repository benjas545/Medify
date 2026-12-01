/* Catálogo Medify · pestañas comerciales: "Para vender" (battlecard) y "Especificaciones"
   Para vender = la conversación con el cliente: qué preguntar, qué destacar, cómo responder y qué cerrar.
   Especificaciones = los datos técnicos: specs, datos que pide el cliente (Notion) y documentación completa. */
import { useApp } from "../../store.jsx";
import { SALES, comFacts, mediaDe, salesKey } from "../../data/ventas.js";
import MediaVenta from "../../components/MediaVenta.jsx";
import { Ext, Gl, NoteBox } from "../../components/ui.jsx";

const Checks = ({ list, cls, mark }) =>
  list.length ? (
    <ul className={"checks " + cls}>
      {list.map((x, k) => (
        <li key={k}>
          <i>{mark}</i>
          <span>
            <Gl text={x} />
          </span>
        </li>
      ))}
    </ul>
  ) : null;

const N = ({ n }) => <span className="sp-n">{n}</span>;

export function SalesTab({ i }) {
  const { set } = useApp();
  const P = SALES[salesKey(i)] || { p: "", d: [], v: [], o: [], r: [] };
  const c = i.com;
  const sd = i.tec.sd || [];
  const has = (k) => sd.some((x) => x[0] === k);
  const pitch = c.pitch || P.p;
  const val = [...(c.dif || []), ...P.v];
  const req = [...(c.req || []), ...P.r];
  /* Lo que dice o pregunta el cliente: objeciones de la guía + preguntas propias del modelo */
  const talk = [...P.o, ...(c.faq || [])];
  const facts = comFacts(i).length;
  const specs = c.specs.length;

  return (
    <>
      <div className="sp-hero box">
        <div className="sp-k">En pocas palabras</div>
        <p className="sp-pitch">
          <Gl text={pitch} />
        </p>
        {c.para && (
          <p className="sp-para">
            <b>Ideal para:</b> <Gl text={c.para} />
          </p>
        )}
        {(facts > 0 || specs > 0) && (
          <button className="lnk sp-go" onClick={() => set({ tab: 1 })}>
            {facts > 0
              ? `Ver los datos técnicos que suele pedir el cliente (${facts}) →`
              : "Ver las especificaciones →"}
          </button>
        )}
      </div>
      <MediaVenta list={mediaDe(i)} />
      <div className="two">
        <div className="box">
          <h3>
            <N n={1} />
            Preguntá para entender la necesidad
          </h3>
          <Checks list={P.d} cls="sp-q" mark="?" />
        </div>
        <div className="box">
          <h3>
            <N n={2} />
            Qué destacar
          </h3>
          <Checks list={val} cls="ck" mark="✓" />
        </div>
      </div>
      {talk.length > 0 && (
        <div className="box">
          <h3>
            <N n={3} />
            Si el cliente dice o pregunta…
          </h3>
          <div className="sp-obj">
            {talk.map((o, k) => (
              <div className="sp-o" key={k}>
                <div className="sp-oq">«{o[0]}»</div>
                <div className="sp-oa">
                  <Gl text={o[1]} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="two">
        <div className="box">
          <h3>Antes de cerrar, confirmá</h3>
          <Checks list={req} cls="al" mark="!" />
          {c.acc && c.acc.length > 0 && (
            <>
              <p className="sp-sub">Accesorios para sumar a la propuesta</p>
              <div className="chips">
                {c.acc.map((x) => (
                  <span className="chip" key={x}>
                    {x}
                  </span>
                ))}
              </div>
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
      <div className="box sp-next">
        <h3>Próximo paso</h3>
        <ol>
          <li>Ofrecé una demostración (presencial o por videollamada) enfocada en lo que el cliente respondió en el punto 1.</li>
          {sd.length > 0 && <li>Mandale la información del equipo: está en la pestaña Documentos.</li>}
          <li>Armá la propuesta con el equipo y lo que surgió en «Antes de cerrar» (accesorios, insumos, requisitos).</li>
          <li>
            {has("inst") || has("cap")
              ? "Si cierra: coordiná la instalación y la capacitación con servicio técnico."
              : "Si cierra: coordiná la entrega y la puesta en marcha con servicio técnico."}
          </li>
        </ol>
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
