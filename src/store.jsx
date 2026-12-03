/* Catálogo Medify · estado compartido de la app (navegación, comparador, recientes, glosario, avisos) */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildGloss, buildGlossRegex, loadUserTerms, saveUserTerms } from "./lib/glosario.js";
import { cargarMaterial, cargarSesion, claveDelLink, recordar } from "./lib/material.js";
import { MAX_CMP, byId, norm } from "./lib/catalogo.js";
import { Ctx, useApp } from "./appContext.js";

export { useApp };

const INITIAL = {
  role: "com", // "com" = Comercial · "tec" = Servicio técnico
  view: "home", // home · cat · item · cmp · gloss
  cat: null,
  grp: null,
  id: null,
  tab: 0,
  filter: "all",
  homeTab: "lines",
  hq: "",
  hline: "all",
  faqK: null, // consulta del Notion que se abre sola al llegar desde el buscador
};

/* Modelos elegidos para comparar: se recuerdan en este navegador (medify-comparar) */
const CMP_KEY = "medify-comparar";
function cargarCmp() {
  try {
    const l = JSON.parse(localStorage.getItem(CMP_KEY) || "[]");
    return Array.isArray(l) ? l.filter((id) => byId(id)).slice(0, MAX_CMP) : [];
  } catch {
    return [];
  }
}

export function AppProvider({ children }) {
  const [S, setS] = useState(INITIAL);
  const [cmp, setCmp] = useState(cargarCmp);
  useEffect(() => {
    try {
      localStorage.setItem(CMP_KEY, JSON.stringify(cmp));
    } catch {
      /* el navegador no permite guardar */
    }
  }, [cmp]);
  const [recent, setRecent] = useState([]);
  const [toastMsg, setToastMsg] = useState({ text: "", open: false });
  const toastT = useRef(null);
  const [userTerms, setUserTerms] = useState(loadUserTerms);
  const [glOpen, setGlOpen] = useState(null);
  /* Material cargado desde la página (Notion). estado: "cargando" | "ok" | "off" | "error".
     editor: este navegador puede editar (abrió el link privado para editar, o la función no pide clave) */
  const [material, setMaterial] = useState({ estado: "cargando", items: [], requiereClave: false, editor: false });
  /* Quién entró (ingreso con usuario y contraseña). Con el ingreso activo, solo el usuario editor edita. */
  const [sesion, setSesion] = useState({ activo: false, usuario: "", rol: "" });
  useEffect(() => {
    claveDelLink();
    Promise.all([cargarMaterial(), cargarSesion()]).then(([m, s]) => {
      setSesion(s);
      /* login: el ingreso con usuario manda; el link privado (#equipo=…) solo vale si no está configurado */
      setMaterial(s.activo ? { ...m, login: true, editor: m.estado === "ok" && s.rol === "editor" } : m);
    });
    /* Si pegan el link privado en una pestaña donde el catálogo ya está abierto, la página no se recarga */
    const alCambiarLink = () => {
      if (claveDelLink()) setMaterial((m) => (m.login ? m : { ...m, editor: m.estado === "ok" }));
    };
    window.addEventListener("hashchange", alCambiarLink);
    return () => window.removeEventListener("hashchange", alCambiarLink);
  }, []);
  /* La clave guardada ya no sirve (se cambió en Vercel): se borra y se ocultan los botones */
  const perderClave = useCallback(() => {
    recordar.quitar("clave");
    setMaterial((m) => ({ ...m, editor: !m.login && !m.requiereClave }));
  }, []);
  /* Lo que se acaba de enviar se muestra al instante, sin esperar a que el Notion lo devuelva */
  const sumarMaterial = useCallback((item) => setMaterial((m) => ({ ...m, items: [...m.items, item] })), []);
  const cambiarMaterial = useCallback((item) => setMaterial((m) => ({ ...m, items: m.items.map((x) => (x.id === item.id ? item : x)) })), []);
  const quitarMaterial = useCallback((id) => setMaterial((m) => ({ ...m, items: m.items.filter((x) => x.id !== id) })), []);

  const toast = useCallback((text) => {
    setToastMsg({ text, open: true });
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastMsg((t) => ({ ...t, open: false })), 2200);
  }, []);

  const go = useCallback((v) => {
    setS((s) => ({ ...s, ...v }));
    try {
      window.scrollTo({ top: 0 });
    } catch {
      /* sin scroll */
    }
  }, []);

  const set = useCallback((v) => setS((s) => ({ ...s, ...(typeof v === "function" ? v(s) : v) })), []);

  const openItem = useCallback(
    (id, tab, role, k) => {
      const faqK = k === undefined || k === null || k === "" ? null : +k;
      go({ view: "item", id, tab: tab || 0, faqK, ...(role ? { role } : {}) });
    },
    [go],
  );

  /* Cambia de área y se queda en la misma pantalla (mismo equipo, misma línea); la pestaña vuelve a la primera */
  const setRole = useCallback((role) => set({ role, tab: 0 }), [set]);

  /* Suma o saca un modelo de la comparación (hasta MAX_CMP) */
  const toggleCmp = useCallback(
    (id) => {
      if (cmp.includes(id)) return setCmp(cmp.filter((x) => x !== id));
      if (cmp.length >= MAX_CMP) return toast(`Podés comparar hasta ${MAX_CMP} modelos a la vez. Sacá uno para sumar otro.`);
      setCmp([...cmp, id]);
    },
    [cmp, toast],
  );

  const addRecent = useCallback((id) => setRecent((r) => (r[0] === id ? r : [id, ...r.filter((x) => x !== id)].slice(0, 4))), []);

  /* Glosario */
  const gloss = useMemo(() => buildGloss(userTerms), [userTerms]);
  const glRx = useMemo(() => buildGlossRegex(gloss), [gloss]);
  const addTerm = useCallback(
    (t, d) => {
      if (gloss.some((g) => norm(g[0]) === norm(t))) return { error: `"${t}" ya está en el glosario.` };
      const next = [...userTerms, [t, d]];
      setUserTerms(next);
      return { saved: saveUserTerms(next) };
    },
    [gloss, userTerms],
  );
  const removeTerm = useCallback(
    (t) => {
      const next = userTerms.filter((x) => x[0] !== t);
      setUserTerms(next);
      saveUserTerms(next);
    },
    [userTerms],
  );

  const value = {
    S, set, go, openItem, setRole,
    cmp, setCmp, toggleCmp,
    recent, addRecent,
    toast, toastMsg,
    gloss, glRx, userTerms, addTerm, removeTerm, glOpen, setGlOpen,
    material, sumarMaterial, cambiarMaterial, quitarMaterial, perderClave,
    sesion,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
