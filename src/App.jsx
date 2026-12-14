/* Catálogo Medify · estructura de la página y selección de la vista actual */
import { useApp } from "./store.jsx";
import { CompareTray, GlossPopup, Header, RoleBar, Toast } from "./components/Layout.jsx";
import SideIndex from "./components/SideIndex.jsx";
import Home from "./views/Home.jsx";
import Category from "./views/Category.jsx";
import Item from "./views/Item.jsx";
import Compare from "./views/Compare.jsx";
import Glossary from "./views/Glossary.jsx";
import Oficina from "./views/Oficina.jsx";

const VIEWS = { home: Home, cat: Category, item: Item, cmp: Compare, gloss: Glossary, oficina: Oficina };

export default function App() {
  const { S } = useApp();
  const View = VIEWS[S.view];
  return (
    <>
      <Header />
      <RoleBar />
      <div className="wrap shell">
        <SideIndex />
        <main>
          <View />
        </main>
      </div>
      <CompareTray />
      <GlossPopup />
      <Toast />
    </>
  );
}
