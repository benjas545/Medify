/* Catálogo Medify · encabezado, selector de área, navegación de página, bandeja de comparación, avisos */
import { useEffect, useState } from "react";
import { useApp } from "../store.jsx";
import { HOME, byId } from "../lib/catalogo.js";
import { salir } from "../lib/material.js";
import { BackIc, HomeIc } from "./ui.jsx";
import SideIndex from "./SideIndex.jsx";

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

/* Secciones del encabezado (en computadora, en la barra; en celular, dentro del menú ☰) */
function Secciones({ className }) {
  const { S, go } = useApp();
  return (
    <>
      <button className={className} aria-current={S.view === "home" && S.homeTab === "lines"} onClick={() => go({ view: "home", homeTab: "lines" })}>
        Inicio
      </button>
      <button className={className} aria-current={S.view === "home" && S.homeTab === "all"} onClick={() => go({ view: "home", homeTab: "all" })}>
        Todos los equipos
      </button>
      <button className={className} aria-current={S.view === "gloss"} onClick={() => go({ view: "gloss" })}>
        Glosario
      </button>
    </>
  );
}

/* Quién entró y botón para salir (solo con el ingreso con usuario configurado) */
function Cuenta() {
  const { sesion } = useApp();
  if (!sesion.activo || !sesion.usuario) return null;
  return (
    <span className="cuenta">
      <span className="cuenta-u" title={sesion.rol === "editor" ? "Puede agregar y editar" : "Solo puede ver"}>
        {sesion.usuario} · {sesion.rol === "editor" ? "editor" : "solo lectura"}
      </span>
      <button type="button" className="cuenta-s" title={`Cerrar la sesión de ${sesion.usuario}`} onClick={salir}>
        Salir
      </button>
    </span>
  );
}

/* Menú para celular y tablet: secciones, modo oscuro e índice de productos.
   Se cierra al tocar afuera, con ✕ o al ir a otra pantalla (no al abrir o cerrar ramas del índice). */
function MenuCelular({ onClose }) {
  const alTocar = (e) => {
    const b = e.target.closest("button");
    if (b && !b.classList.contains("stg") && !b.classList.contains("themebtn")) onClose();
  };
  return (
    <div className="menucel" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="menucel-p" role="dialog" aria-label="Menú" onClick={alTocar}>
        <div className="menucel-h">
          <b>Menú</b>
          <button className="menub" aria-label="Cerrar menú">
            ✕
          </button>
        </div>
        <Secciones className="mitem" />
        <div className="menucel-t">
          <ThemeButton />
          <Cuenta />
        </div>
        <SideIndex />
      </div>
    </div>
  );
}

export function Header() {
  const { go } = useApp();
  const [menu, setMenu] = useState(false);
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
            <Secciones />
            <ThemeButton />
            <Cuenta />
          </nav>
          <button className="menub" aria-label="Abrir menú" aria-expanded={menu} onClick={() => setMenu(true)}>
            ☰
          </button>
        </div>
      </div>
      {menu && <MenuCelular onClose={() => setMenu(false)} />}
    </header>
  );
}

export function RoleBar() {
  const { S, setRole, go } = useApp();
  const enOficina = S.view === "oficina";
  /* Desde Oficina, elegir un área vuelve al inicio de esa área */
  const area = (role) => (enOficina ? go({ view: "home", role, tab: 0 }) : setRole(role));
  return (
    <div className="rolebar">
      <div className="wrap">
        <span>Ver información para</span>
        <div className="seg2" role="group" aria-label="Área">
          <button aria-pressed={!enOficina && S.role === "com"} onClick={() => area("com")}>
            Comercial
          </button>
          <button aria-pressed={!enOficina && S.role === "tec"} onClick={() => area("tec")}>
            Servicio técnico
          </button>
          <button aria-pressed={enOficina} onClick={() => go({ view: "oficina" })}>
            Oficina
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

/* Bandeja fija abajo con los modelos elegidos para comparar (no se muestra en la pantalla de comparación) */
export function CompareTray() {
  const { S, cmp, setCmp, toggleCmp, go } = useApp();
  const open = cmp.length > 0 && S.view !== "cmp";
  return (
    <>
      {open && <div className="tray-sp" aria-hidden="true"></div>}
      <div className={"tray" + (open ? " open" : "")} aria-live="polite" hidden={!open}>
        {open && (
          <>
            <span className="tl">Comparar ({cmp.length})</span>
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
              Vaciar
            </button>
          </>
        )}
      </div>
    </>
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
