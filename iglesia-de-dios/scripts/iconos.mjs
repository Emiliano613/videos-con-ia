// Genera los iconos PNG de la app instalable a partir de src/app/icon.svg.
import sharp from "sharp";
import { readFileSync } from "node:fs";
const svg = readFileSync(new URL("../src/app/icon.svg", import.meta.url));
const cuadrado = Buffer.from(svg.toString().replace('rx="36"', 'rx="0"'));
await sharp(cuadrado, { density: 300 }).resize(180).png().toFile("src/app/apple-icon.png");
for (const t of [192, 512]) await sharp(cuadrado, { density: 300 }).resize(t).png().toFile(`public/marca/icono-${t}.png`);
