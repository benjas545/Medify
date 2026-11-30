/* Catálogo Medify · estructura de la página y selección de la vista actual */
import { useApp } from "./store.jsx";
import { GlossPopup, Header, RoleBar, Toast } from "./components/Layout.jsx";
import SideIndex from "./components/SideIndex.jsx";
import Home from "./views/Home.jsx";
import Category from "./views/Category.jsx";
import Item from "./views/Item.jsx";
import Glossary from "./views/Glossary.jsx";

const VIEWS = { home: Home, cat: Category, item: Item, gloss: Glossary };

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
      <GlossPopup />
      <Toast />
    </>
  );
}
