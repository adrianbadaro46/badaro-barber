import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir = path.join(process.cwd(), "public", "images");

const brand = "#FFD400";
const ink = "#0C0C0C";
const white = "#F5F5F5";

function gridDefs() {
  return `
    <defs>
      <pattern id="grid" width="90" height="90" patternUnits="userSpaceOnUse">
        <path d="M 90 0 L 0 0 0 90" fill="none" stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1"/>
      </pattern>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${brand}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${brand}" stop-opacity="0"/>
      </radialGradient>
    </defs>`;
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function svg({ width, height, code, label, note, align = "left" }) {
  label = esc(label);
  note = esc(note);
  const isPortrait = height >= width;
  const pad = Math.round(Math.min(width, height) * 0.075);
  const codeSize = Math.min(width, height) * (isPortrait ? 0.42 : 0.36);
  const labelSize = Math.min(width, height) * 0.085;
  const noteSize = Math.min(width, height) * 0.026;
  const metaSize = Math.min(width, height) * 0.02;
  const cx = align === "center" ? width / 2 : pad;
  const anchor = align === "center" ? "middle" : "start";
  const labelY = height - pad - noteSize * 3.6;
  const codeY = labelY - labelSize * 0.55;
  const lineY = height - pad - noteSize * 1.9;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${gridDefs()}
    <rect width="${width}" height="${height}" fill="${ink}"/>
    <rect width="${width}" height="${height}" fill="url(#grid)"/>
    <circle cx="${width * 0.85}" cy="${height * 0.2}" r="${Math.min(width, height) * 0.5}" fill="url(#glow)"/>

    <g transform="translate(${pad}, ${pad})">
      <rect width="${Math.round(Math.min(width, height) * 0.085)}" height="${Math.round(Math.min(width, height) * 0.085)}" fill="${brand}"/>
      <path d="M ${Math.min(width, height) * 0.024} ${Math.min(width, height) * 0.067} V ${Math.min(width, height) * 0.02} h ${Math.min(width, height) * 0.011} l ${Math.min(width, height) * 0.02} ${Math.min(width, height) * 0.028} V ${Math.min(width, height) * 0.02} h ${Math.min(width, height) * 0.01} V ${Math.min(width, height) * 0.067} h ${Math.min(width, height) * 0.011} l -${Math.min(width, height) * 0.02} -${Math.min(width, height) * 0.028} Z" fill="${ink}"/>
    </g>
    <text x="${pad + Math.min(width, height) * 0.115}" y="${pad + Math.min(width, height) * 0.036}" font-family="DejaVu Sans, sans-serif" font-size="${metaSize * 1.15}" font-weight="bold" letter-spacing="${metaSize * 0.12}" fill="${white}">BADARO</text>
    <text x="${pad + Math.min(width, height) * 0.115}" y="${pad + Math.min(width, height) * 0.065}" font-family="DejaVu Sans, sans-serif" font-size="${metaSize * 0.85}" font-weight="bold" letter-spacing="${metaSize * 0.28}" fill="${brand}">BARBER</text>

    <text x="${cx}" y="${codeY}" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="${codeSize}" letter-spacing="-${codeSize * 0.02}" text-anchor="${anchor}" fill="none" stroke="${brand}" stroke-opacity="0.9" stroke-width="${Math.max(1, codeSize * 0.008)}">${code}</text>

    <text x="${cx}" y="${labelY}" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="${labelSize}" letter-spacing="-${labelSize * 0.02}" text-anchor="${anchor}" fill="${white}">${label}</text>
    <text x="${cx}" y="${labelY + noteSize * 1.65}" font-family="DejaVu Sans, sans-serif" font-size="${noteSize}" text-anchor="${anchor}" fill="${white}" fill-opacity="0.55">${note}</text>

    <line x1="${pad}" y1="${lineY}" x2="${width - pad}" y2="${lineY}" stroke="${brand}" stroke-opacity="0.55" stroke-width="1"/>
    <text x="${pad}" y="${height - pad}" font-family="DejaVu Sans, sans-serif" font-size="${metaSize * 0.82}" font-weight="bold" letter-spacing="${metaSize * 0.16}" fill="${brand}">SUBSTITUA ESTE ARQUIVO EM /public/images</text>
    <text x="${width - pad}" y="${height - pad}" font-family="DejaVu Sans, sans-serif" font-size="${metaSize * 0.82}" text-anchor="end" fill="${white}" fill-opacity="0.4">${width} × ${height}</text>

    <g opacity="0.94" transform="translate(${width - pad - Math.min(width, height) * 0.16}, ${height * 0.16}) rotate(90)">
      <text font-family="DejaVu Sans, sans-serif" font-size="${metaSize * 0.8}" font-weight="bold" letter-spacing="${metaSize * 0.4}" fill="${white}" fill-opacity="0.35">FOTO DEMONSTRATIVA</text>
    </g>
  </svg>`;
}

const images = [
  { file: "hero-fade-portrait.jpg", width: 1200, height: 1800, code: "01", label: "RETRATO PRINCIPAL", note: "Corte masculino / hero da página", align: "center" },
  { file: "about-interior.jpg", width: 1800, height: 1200, code: "02", label: "AMBIENTE", note: "Interior da barbearia / sobre", align: "left" },
  { file: "about-at-work.jpg", width: 1200, height: 1800, code: "03", label: "EQUIPE & BASTIDORES", note: "Barbeiro em ação / sobre", align: "left" },
  { file: "gallery-buzz-cut.jpg", width: 1200, height: 1800, code: "04", label: "BUZZ CUT + BARBA", note: "Galeria / acabamento", align: "center" },
  { file: "gallery-back-fade.jpg", width: 1200, height: 1800, code: "05", label: "FADE TEXTURIZADO", note: "Galeria / degradê", align: "center" },
  { file: "gallery-textured-beard.jpg", width: 1200, height: 800, code: "06", label: "TEXTURA & BARBA", note: "Galeria / corte + barba", align: "left" },
  { file: "gallery-side-profile.jpg", width: 1200, height: 1800, code: "07", label: "PERFIL NA RÉGUA", note: "Galeria / fade", align: "center" },
  { file: "gallery-modern-cut.jpg", width: 1200, height: 1800, code: "08", label: "MODERNO & LIMPO", note: "Galeria / corte", align: "center" },
  { file: "gallery-razor-shave.jpg", width: 1200, height: 1800, code: "09", label: "BARBEAR TRADICIONAL", note: "Galeria / barba", align: "center" },
  { file: "gallery-razor-fade.jpg", width: 1200, height: 800, code: "10", label: "ACABAMENTO NA NAVALHA", note: "Galeria / detalhe", align: "left" },
];

await mkdir(outDir, { recursive: true });

for (const image of images) {
  const svgBuffer = Buffer.from(svg(image));
  await sharp(svgBuffer, { density: 144 })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(outDir, image.file));
  console.log(`✓ ${image.file}`);
}
