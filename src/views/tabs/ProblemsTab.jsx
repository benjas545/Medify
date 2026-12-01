/* Catálogo Medify · pestaña "Problemas": consultas del registro de Notion (consulta → solución paso a paso) */
import { useEffect, useRef, useState } from "react";
import { GUIA_URL, NOTION_DB } from "../../data/datos.js";
import { norm } from "../../lib/catalogo.js";
import { Ext, Gl, NoteBox } from "../../components/ui.jsx";
import { Agregar, Editable, useSeccion } from "../../components/Aportes.jsx";

function CopyCode({ code }) {
  const [label, setLabel] = useState("Copiar");
  const pre = useRef(null);
  const copy = () => {
    const done = (t) => {
      setLabel(t);
      setTimeout(() => setLabel("Copiar"), 1600);
    };
    (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(
      () => done("Copiado"),
      () => {
        /* Sin permiso para el portapapeles: se selecciona el texto para copiarlo a mano */
        const r = document.createRange();
        r.selectNodeContents(pre.current);
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
        done("Ctrl+C");
      },
    );
  };
  return (
    <div className="code">
      <button className="cpy" type="button" onClick={copy}>
        {label}
      </button>
      <pre ref={pre}>{code}</pre>
    </div>
  );
}

function FaqCard({ f, initiallyOpen, hidden }) {
  const [open, setOpen] = useState(initiallyOpen);
  const ref = useRef(null);
  useEffect(() => {
    if (initiallyOpen && ref.current) setTimeout(() => ref.current && ref.current.scrollIntoView({ block: "center" }), 30);
  }, [initiallyOpen]);
  return (
    <details className="faq box" open={open} hidden={hidden} ref={ref} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="q">{f.t}</span>
        <span className="ap">{f.ap}</span>
      </summary>
      <div className="fb">
        {f.s.length > 1 ? (
          <ol>
            {f.s.map((x, k) => (
              <li key={k}>
                <Gl text={x} />
              </li>
            ))}
          </ol>
        ) : f.s.length === 1 ? (
          <p>
            <Gl text={f.s[0]} />
          </p>
        ) : null}
        {!f.s.length && f.img && <p className="note">La solución está en una captura de pantalla de la página de Notion.</p>}
        {f.code && <CopyCode code={f.code} />}
        {f.img && f.s.length > 0 && <p className="note">La página de Notion tiene capturas de pantalla del paso a paso.</p>}
        {f.vid && <p className="note">{f.s.length ? "La página de Notion tiene un video del procedimiento." : "La solución está en un video de la página de Notion."}</p>}
        {f.pass && <p className="note">Requiere la credencial de servicio: está en la página de Notion (no se publica acá).</p>}
        <div className="fl">
          {f.link && <Ext href={f.link[1]}>{f.link[0]}</Ext>}
          <Ext href={f.url}>Abrir en Notion</Ext>
        </div>
      </div>
    </details>
  );
}

function FaqBlock({ list, openK }) {
  const [q, setQ] = useState("");
  const words = norm(q).trim().split(/\s+/).filter(Boolean);
  const visible = list.map((f) => {
    const hay = norm(f.t + " " + f.s.join(" ") + " " + f.ap);
    return words.every((w) => hay.includes(w));
  });
  return (
    <>
      <div className="faqhd">
        <div>
          <b>{list.length} consultas del registro de Notion</b>
          <span className="note"> · patrón: consulta → solución paso a paso</span>
        </div>
        <input type="search" className="faqq" placeholder="Filtrar consultas (ej.: wifi, error, exportar)" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="faqs">
        {list.map((f, k) => (
          <FaqCard key={k} f={f} initiallyOpen={openK === k} hidden={!visible[k]} />
        ))}
      </div>
      <p className="note faqnone" hidden={visible.some(Boolean)}>
        Ninguna consulta coincide. Probá con otra palabra o buscá en el <Ext href={NOTION_DB}>registro completo de Notion</Ext>.
      </p>
    </>
  );
}

/* Problemas resueltos que agregó el equipo desde la ficha (editables) */
function DelEquipo({ i }) {
  const { lista } = useSeccion("problemas", i, []);
  return (
    <>
      {lista.length > 0 && (
        <div className="faqs">
          {lista.map((e) => (
            <details className="faq box" key={e.clave}>
              <summary>
                <span className="q">{e.titulo}</span>
                <span className="ap">Cargado por el equipo</span>
              </summary>
              <div className="fb">
                <Editable seccion="problemas" i={i} e={e}>
                  <p>
                    <Gl text={e.texto} />
                  </p>
                </Editable>
              </div>
            </details>
          ))}
        </div>
      )}
      <Agregar seccion="problemas" i={i} texto="+ Agregar problema resuelto" />
    </>
  );
}

export default function ProblemsTab({ i, openK }) {
  const p = i.tec.prob;
  const { lista } = useSeccion("problemas", i, []);
  return (
    <>
      {p.length > 0 ? <FaqBlock list={p} openK={openK} /> : !lista.length && <NoteBox>Sin registros todavía.</NoteBox>}
      <DelEquipo i={i} />
      <p className="note" style={{ margin: 0 }}>
        Para diagnosticar paso a paso por síntoma usá la{" "}
        {GUIA_URL ? (
          <Ext href={GUIA_URL} style={{ color: "var(--primary)", fontWeight: 600 }}>
            Guía de diagnóstico
          </Ext>
        ) : (
          "página Guía de diagnóstico de este sitio"
        )}
        .
      </p>
    </>
  );
}
