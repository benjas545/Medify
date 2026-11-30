/* Revisa que no se hayan colado contraseñas ni precios en el contenido (reglas 1 y 2 de CLAUDE.md).
   Usa las mismas reglas que la función /api/material (api/_reglas.js). Uso: npm run check */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PROHIBIDO } from "../api/_reglas.js";

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(jsx?|css|html)$/.test(f) && files.push(p); });
walk("src");
files.push("index.html");

let bad = 0;
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, n) => {
    // No cuentan: plantillas de JS ("${"), el campo de clave del formulario (type="password")
    // ni el tipo de dato "precio" que no aparece en pantalla
    const clean = line.replace(/\$\{/g, "").replace(/type="password"/g, "");
    if (PROHIBIDO.some((p) => p.test(clean))) { bad++; console.log(`${f}:${n + 1}: ${line.trim().slice(0, 140)}`); }
  });
}
if (bad) { console.error(`\n${bad} línea(s) para revisar: posibles contraseñas o precios.`); process.exit(1); }
console.log("OK: no hay contraseñas ni precios en el contenido.");
