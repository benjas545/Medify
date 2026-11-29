/* Catálogo Medify · estado compartido de la app (navegación, comparador, glosario, avisos) */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { buildGloss, buildGlossRegex, loadUserTerms, saveUserTerms } from "./lib/glosario.js";
import { norm } from "./lib/catalogo.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const INITIAL = {
  role: "com", // "com" = Comercial · "tec" = Servicio técnico
  view: "home", // home · cat · item · cmp · gloss
  cat: null,
  grp: null,
  id: null,
  tab: 0,
  filter: "all",
  feats: [],
  homeTab: "lines",
  hq: "",
  hline: "all",
  faqK: null, // consulta del Notion que se abre sola al llegar desde el buscador
};

export function AppProvider({ children }) {
  const [S, setS] = useState(INITIAL);
  const [cmp, setCmp] = useState([]);
  const [recent, setRecent] = useState([]);
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [toastMsg, setToastMsg] = useState({ text: "", open: false });
  const toastT = useRef(null);
  const [userTerms, setUserTerms] = useState(loadUserTerms);
  const [glOpen, setGlOpen] = useState(null);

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

  const setRoleHome = useCallback((role) => go({ role, tab: 0, view: "home" }), [go]);

  const toggleCmp = useCallback(
    (id) => {
      if (cmp.includes(id)) return setCmp(cmp.filter((x) => x !== id));
      if (cmp.length >= 3) return toast("Podés comparar hasta 3 modelos a la vez.");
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
    S, set, go, openItem, setRoleHome,
    cmp, setCmp, toggleCmp, onlyDiff, setOnlyDiff,
    recent, addRecent,
    toast, toastMsg,
    gloss, glRx, userTerms, addTerm, removeTerm, glOpen, setGlOpen,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
