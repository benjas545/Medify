/* Contexto de la app en un módulo aparte, sin dependencias de los datos:
   así la recarga en vivo de Vite no lo vuelve a crear al editar datos.js o ventas.js. */
import { createContext, useContext } from "react";

export const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
