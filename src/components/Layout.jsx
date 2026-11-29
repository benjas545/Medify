/* Catálogo Medify · encabezado, selector de área, navegación de página, bandeja de comparación, avisos */
import { useEffect, useState } from "react";
import { useApp } from "../store.jsx";
import { HOME, byId } from "../lib/catalogo.js";
import { BackIc, HomeIc } from "./ui.jsx";

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.getAttribute("data-theme") === "dark");
  const toggle = () => {
    const next = !dark;
    if (next) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("medify-tema", next ? "dark" : "light");
    } catch {
      /* el navegador no permite guardar */
    }
    setDark(next);
  };
  return (
    <button className="themebtn" type="button" aria-pressed={dark} title={dark ? "Volver al modo claro" : "Pasar a modo oscuro"} onClick={toggle}>
      <span className="sw2"></span>
      <span>Modo oscuro</span>
    </button>
  );
}

export function Header() {
  const { S, go } = useApp();
  return (
    <header className="top">
      <div className="wrap">
        <div className="nav">
          <button className="logo" aria-label="Ir al inicio" onClick={() => go(HOME)}>
            <span className="wm">
              medify<i>.</i>
            </span>
            <span className="sub">Catálogo interno</span>
          </button>
          <nav className="navl" aria-label="Secciones">
            <button aria-current={S.view === "home" && S.homeTab === "lines"} onClick={() => go({ view: "home", homeTab: "lines" })}>
              Inicio
            </button>
            <button aria-current={S.view === "home" && S.homeTab === "all"} onClick={() => go({ view: "home", homeTab: "all" })}>
              Todos los equipos
            </button>
            <button aria-current={S.view === "gloss"} onClick={() => go({ view: "gloss" })}>
              Glosario
            </button>
            <ThemeButton />
          </nav>
        </div>
      </div>
    </header>
  );
}

export function RoleBar() {
  const { S, setRoleHome } = useApp();
  return (
    <div className="rolebar">
      <div className="wrap">
        <span>Ver información para</span>
        <div className="seg2" role="group" aria-label="Área">
          <button aria-pressed={S.role === "com"} onClick={() => setRoleHome("com")}>
            Comercial
          </button>
          <button aria-pressed={S.role === "tec"} onClick={() => setRoleHome("tec")}>
            Servicio técnico
          </button>
        </div>
      </div>
    </div>
  );
}

/* Barra "Volver a…" + ruta. back = [texto, destino]; trail = [[texto, destino | null], …] */
export function PageNav({ back, trail }) {
  const { go } = useApp();
  return (
    <nav className="pnav" aria-label="Navegación">
      <button className="pback" onClick={() => go(back[1])}>
        <BackIc />
        {back[0]}
      </button>
      <ol className="trail">
        {trail.map(([label, dest], k) => (
          <li key={k}>
            {dest ? (
              <button onClick={() => go(dest)}>
                {k === 0 && <HomeIc />}
                {label}
              </button>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CompareTray() {
  const { S, cmp, setCmp, toggleCmp, go } = useApp();
  const open = cmp.length > 0 && S.view !== "cmp";
  return (
    <div className={"tray" + (open ? " open" : "")} aria-live="polite">
      {open && (
        <>
          <span className="tl">Comparar</span>
          {cmp.map((id) => {
            const i = byId(id);
            return (
              <span className="tc" key={id}>
                {i.modelo}
                <button aria-label={"Quitar " + i.modelo} onClick={() => toggleCmp(id)}>
                  ×
                </button>
              </span>
            );
          })}
          <button className="btn1" disabled={cmp.length < 2} onClick={() => go({ view: "cmp" })}>
            {cmp.length < 2 ? "Elegí otro modelo" : "Comparar ahora"}
          </button>
          <button className="lnk" onClick={() => setCmp([])}>
            Limpiar
          </button>
        </>
      )}
    </div>
  );
}

export function Toast() {
  const { toastMsg } = useApp();
  return (
    <div className={"toast" + (toastMsg.open ? " open" : "")} role="status">
      {toastMsg.text}
    </div>
  );
}

/* Ventanita con el significado de un término del glosario. Se cierra al tocar afuera. */
export function GlossPopup() {
  const { gloss, glOpen, setGlOpen } = useApp();
  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest(".glpop") && !e.target.closest(".gl")) setGlOpen(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [setGlOpen]);
  const g = glOpen != null ? gloss[glOpen] : null;
  return (
    <div className={"glpop" + (g ? " open" : "")} role="dialog" aria-live="polite">
      {g && (
        <>
          <div>
            <b>{g[0]}</b>
            <p>{g[1]}</p>
          </div>
          <button className="x" aria-label="Cerrar" onClick={() => setGlOpen(null)}>
            ×
          </button>
        </>
      )}
    </div>
  );
}
