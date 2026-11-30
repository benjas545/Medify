/* Reglas de contenido del catálogo (ver CLAUDE.md): nada de contraseñas ni precios.
   Las usa la función /api/material para rechazar envíos y scripts/check-content.js para revisar el código. */

export const PROHIBIDO = [
  /contraseñ[ao]s?\s*[:=]/i,
  /password/i,
  /\bprecios?\b/i,
  /lista de precios/i,
  /\$\s?\d/,
  /\b(usd|u\$s|ars)\s?\d/i,
];

/* Devuelve true si el texto rompe alguna regla */
export const rompeReglas = (txt) => PROHIBIDO.some((p) => p.test(String(txt || "")));
