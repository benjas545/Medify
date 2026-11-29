/* Catálogo Medify · pestañas comerciales: "Para vender" (battlecard) y "Especificaciones" */
import { SALES, comFacts, salesKey } from "../../data/ventas.js";
import { Chips, Ext, Gl, NoteBox } from "../../components/ui.jsx";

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
  const P = SALES[salesKey(i)] || { p: "", d: [], v: [], o: [], r: [] };
  const c = i.com;
  const sd = i.tec.sd || [];
  const nprob = (i.tec.prob || []).length;
  const pitch = c.pitch || P.p;
  const val = [...(c.dif || []), ...P.v];
  const req = [...(c.req || []), ...P.r];
  const cust = [...(c.faq || []).map((f) => ({ t: f[0], s: [f[1]] })), ...comFacts(i)];
  const has = (k) => sd.some((x) => x[0] === k);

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
        <Chips list={i.chips} className="chips" />
      </div>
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
      {P.o.length > 0 && (
        <div className="box">
          <h3>
            <N n={3} />
            Si el cliente dice…
          </h3>
          <div className="sp-obj">
            {P.o.map((o, k) => (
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
      {cust.length > 0 && (
        <div className="box">
          <h3>
            <N n={P.o.length ? 4 : 3} />
            Datos que suele pedir el cliente
          </h3>
          <div className="sp-facts">
            {cust.map((f, k) => (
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
      <div className="two">
        <div className="box">
          <h3>Antes de cerrar, confirmá</h3>
          <Checks list={req} cls="al" mark="!" />
        </div>
        <div className="box">
          <h3>Respaldo de Medify</h3>
          <ul className="checks ck">
            <li>
              <i>✓</i>
              <span>
                Servicio técnico de Medify
                {nprob ? ` con ${nprob} ${nprob === 1 ? "consulta resuelta" : "consultas resueltas"} en su registro para este equipo` : ""}.
              </span>
            </li>
            {has("inst") && (
              <li>
                <i>✓</i>
                <span>Guía de instalación disponible.</span>
              </li>
            )}
            {has("cap") && (
              <li>
                <i>✓</i>
                <span>Material de capacitación para el cliente.</span>
              </li>
            )}
            {(has("man") || has("ds")) && (
              <li>
                <i>✓</i>
                <span>Manual{has("ds") ? " y datasheet" : ""} del proveedor para responder dudas técnicas.</span>
              </li>
            )}
          </ul>
          {sd.length > 0 && (
            <div className="sp-links">
              {sd.map((x, k) => (
                <Ext className="chip" href={x[2]} key={k}>
                  {x[1]}
                </Ext>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="box sp-next">
        <h3>Próximo paso</h3>
        <ol>
          <li>Ofrecé una demostración (presencial o por videollamada) enfocada en lo que el cliente respondió en el punto 1.</li>
          <li>Mandale la información del equipo: las carpetas están en la pestaña Documentos.</li>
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
          <h3>Datos técnicos registrados</h3>
          <table>
            <tbody>
              {facts.map((f, k) => (
                <tr key={k}>
                  <td>{f.t}</td>
                  <td>
                    {f.s.length ? (
                      f.s.map((x, j) => (
                        <span key={j}>
                          {j > 0 && <br />}
                          <Gl text={x} />
                        </span>
                      ))
                    ) : (
                      <span className="note">Ver en Notion</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!c.specs.length && !facts.length && <NoteBox>Todavía no hay especificaciones cargadas en el catálogo para este modelo.</NoteBox>}
      {man.length > 0 && (
        <div className="box">
          <h3>Especificaciones completas</h3>
          <p className="note">Están en el manual o la documentación del proveedor:</p>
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
