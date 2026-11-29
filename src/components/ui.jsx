/* Catálogo Medify · piezas chicas de interfaz que se usan en todas las vistas */
import { IC } from "../data/datos.js";
import { ST, tint } from "../lib/catalogo.js";
import { useApp } from "../store.jsx";

/* Ícono del tipo de equipo, sobre un fondo teñido con el color de la línea */
export function Ico({ k, color }) {
  return (
    <span className="ico" style={{ background: tint(color) }}>
      {/* Los íconos son SVG fijos definidos en datos.js (IC) */}
      <svg viewBox="0 0 40 40" aria-hidden="true" style={{ color }} dangerouslySetInnerHTML={{ __html: IC[k] }} />
    </span>
  );
}

export const Badge = ({ st }) => <span className={"badge " + ST[st][0]}>{ST[st][1]}</span>;

export const Chips = ({ list, className = "chips" }) =>
  list && list.length ? (
    <span className={className}>
      {list.map((x) => (
        <span className="chip" key={x}>
          {x}
        </span>
      ))}
    </span>
  ) : null;

export const Ext = ({ href, children, ...p }) => (
  <a href={href} target="_blank" rel="noopener" {...p}>
    {children}
  </a>
);

export const NoteBox = ({ children, title }) => (
  <div className="box">
    {title && <h3>{title}</h3>}
    <p className="note" style={{ margin: 0 }}>
      {children}
    </p>
  </div>
);

export const NoInfo = ({ style }) => (
  <span className="noinfo" style={style}>
    Sin info en el Drive
  </span>
);

/* Texto con los términos del glosario marcados: se tocan para ver qué significan.
   Cada término se marca solo la primera vez que aparece en el texto. */
export function Gl({ text }) {
  const { gloss, glRx, setGlOpen } = useApp();
  const txt = String(text ?? "");
  const out = [];
  const seen = new Set();
  let last = 0;
  for (const m of txt.matchAll(glRx)) {
    const k = gloss.findIndex((g) => g[0].toLowerCase() === m[0].toLowerCase());
    if (k < 0 || seen.has(k)) continue;
    seen.add(k);
    if (m.index > last) out.push(txt.slice(last, m.index));
    out.push(
      <button
        key={m.index}
        className="gl"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setGlOpen(k);
        }}
      >
        {m[0]}
      </button>,
    );
    last = m.index + m[0].length;
  }
  if (last < txt.length) out.push(txt.slice(last));
  return <>{out}</>;
}

/* Íconos de navegación */
export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const BackIc = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const HomeIc = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 7.5 8 2.5l6 5M3.5 6.5V13.5h3.5v-4h2v4h3.5V6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
export const Chev = ({ open }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ transform: `rotate(${open ? 90 : 0}deg)`, transition: "transform .15s" }}>
    <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const SearchIc = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
export const FolderIc = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1.5 4.5a1 1 0 0 1 1-1h3.6l1.4 1.5h6a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
