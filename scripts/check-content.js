/* Revisa que no se hayan colado contraseñas ni precios en el contenido (reglas 1 y 2 de CLAUDE.md).
   Uso: npm run check */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PATTERNS = [/contraseña\s*:/i, /password/i, /\bprecios?\b/i, /lista de precios/i, /\$\s?\d/];
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(jsx?|css|html)$/.test(f) && files.push(p); });
walk("src");
files.push("index.html");

let bad = 0;
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, n) => {
    // Las plantillas de JS usan "${": no cuentan como montos
    const clean = line.replace(/\$\{/g, "");
    if (PATTERNS.some((p) => p.test(clean))) { bad++; console.log(`${f}:${n + 1}: ${line.trim().slice(0, 140)}`); }
  });
}
if (bad) { console.error(`\n${bad} línea(s) para revisar: posibles contraseñas o precios.`); process.exit(1); }
console.log("OK: no hay contraseñas ni precios en el contenido.");
