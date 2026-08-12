#!/usr/bin/env node
// Regression check for the primary theme color (#D1FE17) token pairings in
// src/app/globals.css. Verifies WCAG AA contrast (4.5:1 normal text,
// 3:1 large text/UI) for every place the primary token is paired with a
// fixed text/icon color, in both the dark (default) and light themes.
// Run with: node scripts/check-theme-contrast.mjs

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cssPath = path.join(__dirname, "..", "src", "app", "globals.css");
const css = readFileSync(cssPath, "utf8");

function extractBlock(source, startMarker) {
  const start = source.indexOf(startMarker);
  if (start === -1) throw new Error(`Could not find block: ${startMarker}`);
  let depth = 0;
  let i = source.indexOf("{", start);
  const blockStart = i;
  for (; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}") {
      depth--;
      if (depth === 0) break;
    }
  }
  return source.slice(blockStart, i + 1);
}

function parseVars(block) {
  const vars = {};
  const re = /--([a-z0-9-]+):\s*([^;]+);/gi;
  let m;
  while ((m = re.exec(block))) {
    vars[m[1].trim()] = m[2].trim();
  }
  return vars;
}

function resolve(vars, value, guard = 0) {
  if (guard > 10) return value;
  const varRef = value.match(/^var\(--([a-z0-9-]+)\)$/i);
  if (varRef && vars[varRef[1]]) {
    return resolve(vars, vars[varRef[1]], guard + 1);
  }
  return value;
}

const darkBlock = extractBlock(css, "@theme");
const lightBlock = extractBlock(css, '[data-theme="light"]');
const darkVars = parseVars(darkBlock);
const lightVars = parseVars(lightBlock);
// Light theme falls back to dark/base values for anything it doesn't override.
const lightMerged = { ...darkVars, ...lightVars };

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function relLum({ r, g, b }) {
  const chan = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
}

function contrast(hex1, hex2) {
  const l1 = relLum(hexToRgb(hex1));
  const l2 = relLum(hexToRgb(hex2));
  const [lighter, darker] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (lighter + 0.05) / (darker + 0.05);
}

function isHex(value) {
  return /^#[0-9a-f]{6}$/i.test(value.trim());
}

// Pairs to check: [description, textVarOrHex, bgVarOrHex, minRatio]
const CHECKS = [
  ["on-primary text on primary bg", "var(--color-on-primary)", "var(--color-primary)", 4.5],
  ["on-primary text on primary-dark bg", "var(--color-on-primary)", "var(--color-primary-dark)", 4.5],
  ["on-primary text on primary-deeper bg", "var(--color-on-primary)", "var(--color-primary-deeper)", 3],
  ["primary-soft text on dark surface", "var(--color-primary-soft)", "var(--color-dark)", 4.5],
];

let failed = false;

for (const themeName of ["dark (default)", "light"]) {
  const vars = themeName.startsWith("dark") ? darkVars : lightMerged;
  console.log(`\n${themeName} theme:`);
  for (const [label, textRef, bgRef, min] of CHECKS) {
    const textVal = resolve(vars, textRef);
    const bgVal = resolve(vars, bgRef);
    if (!isHex(textVal) || !isHex(bgVal)) {
      console.log(`  ~ ${label}: skipped (non-solid value: ${textVal} on ${bgVal})`);
      continue;
    }
    const ratio = contrast(textVal, bgVal);
    const pass = ratio >= min;
    if (!pass) failed = true;
    console.log(
      `  ${pass ? "✓" : "✗"} ${label}: ${ratio.toFixed(2)}:1 (needs ${min}:1) [${textVal} on ${bgVal}]`,
    );
  }
}

if (failed) {
  console.error("\nContrast check FAILED — see ✗ entries above.");
  process.exit(1);
} else {
  console.log("\nAll primary theme color contrast checks passed.");
}
