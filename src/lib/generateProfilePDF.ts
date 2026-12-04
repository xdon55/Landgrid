import { jsPDF } from "jspdf";
import {
  COMPANY,
  STATS,
  SERVICES,
  VALUES,
  PROJECTS,
  PROCESS,
  TESTIMONIAL,
  LIBASE2,
  LIGRIP_O2_LITE,
  LIGRIP_O2,
  GREENVALLEY_PRODUCTS,
  GREENVALLEY_SOFTWARE,
  GREENVALLEY_APPLICATIONS,
} from "./data";

type RGB = [number, number, number];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_Y = 280;
const CONTENT_TOP = 44;
const CONTENT_BOTTOM = FOOTER_Y - 6;
let landgridLogoData: string | null = null;

let pdfPage = 0;
let pdfTheme: "light" | "dark" = "light";
let pdfDoc: jsPDF | null = null;
let pageFresh = false;

const FOREST_950: RGB = [5, 23, 16];
const FOREST_900: RGB = [10, 39, 27];
const FOREST_800: RGB = [18, 61, 43];
const FOREST_700: RGB = [29, 90, 64];
const FOREST_500: RGB = [58, 138, 103];
const FOREST_300: RGB = [140, 198, 168];
const FOREST_100: RGB = [220, 238, 228];
const GOLD: RGB = [212, 162, 76];
const GOLD_LIGHT: RGB = [242, 224, 184];
const IVORY: RGB = [247, 245, 239];
const WHITE: RGB = [255, 255, 255];
const INK: RGB = [51, 60, 55];
const MUTED: RGB = [112, 120, 116];

const imageCache = new Map<string, string | null>();
const aliasMap = new Map<string, string>();
let aliasCounter = 0;

/** Loads an image, downsizes it on a canvas and returns a compact data URL. */
async function loadImage(url: string, maxDim = 1000, keepAlpha = false): Promise<string | null> {
  const key = `${url}|${maxDim}|${keepAlpha}`;
  if (imageCache.has(key)) return imageCache.get(key)!;
  const result = await new Promise<string | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        if (!keepAlpha) {
          ctx.fillStyle = "#051710";
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(keepAlpha ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.8));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
  imageCache.set(key, result);
  return result;
}

function imageAlias(dataUrl: string) {
  let alias = aliasMap.get(dataUrl);
  if (!alias) {
    alias = `img${aliasCounter++}`;
    aliasMap.set(dataUrl, alias);
  }
  return alias;
}

function fill(doc: jsPDF, color: RGB) {
  doc.setFillColor(color[0], color[1], color[2]);
}

function stroke(doc: jsPDF, color: RGB) {
  doc.setDrawColor(color[0], color[1], color[2]);
}

function ink(doc: jsPDF, color: RGB) {
  doc.setTextColor(color[0], color[1], color[2]);
}

function font(doc: jsPDF, size: number, style: "normal" | "bold" | "italic" | "bolditalic" = "normal", color: RGB = INK) {
  doc.setFont("helvetica", style);
  doc.setFontSize(size);
  ink(doc, color);
}

function lineHeight(size: number) {
  return size * 0.52;
}

function textBlock(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  width: number,
  size = 14,
  color: RGB = INK,
  style: "normal" | "bold" | "italic" | "bolditalic" = "normal",
  flow = false,
) {
  font(doc, size, style, color);
  const lines = doc.splitTextToSize(text, width) as string[];
  const lh = lineHeight(size);
  if (!flow) {
    lines.forEach((line, index) => doc.text(line, x, y + index * lh));
    return y + lines.length * lh;
  }

  let cursorY = y;
  lines.forEach((line) => {
    if (cursorY > CONTENT_BOTTOM) {
      cursorY = breakPage(doc);
    }
    font(doc, size, style, color);
    doc.text(line, x, cursorY);
    cursorY += lh;
  });
  return cursorY;
}

function drawLogo(doc: jsPDF, x: number, y: number, dark = true) {
  if (landgridLogoData) {
    if (dark) {
      fill(doc, IVORY);
      doc.roundedRect(x, y - 5, 32, 32, 4, 4, "F");
    }
    addImage(doc, landgridLogoData, x, y - 5, 32, 32, "contain");
    return;
  }
  font(doc, 17, "bold", dark ? IVORY : FOREST_900);
  doc.text("LANDGRID", x, y + 8.5);
}

function pageFooter(doc: jsPDF, pageNum: number, dark = false) {
  stroke(doc, dark ? FOREST_700 : GOLD);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, FOOTER_Y, PAGE_W - MARGIN, FOOTER_Y);
  font(doc, 9.5, "normal", dark ? FOREST_300 : MUTED);
  doc.text(`Landgrid Uganda Limited - Company Profile ${new Date().getFullYear()}`, MARGIN, FOOTER_Y + 7);
  const pg = String(pageNum).padStart(2, "0");
  font(doc, 11, "bold", dark ? GOLD : FOREST_700);
  doc.text(pg, PAGE_W - MARGIN - doc.getTextWidth(pg), FOOTER_Y + 7);
}

function startPage(doc: jsPDF, pageNum: number, theme: "light" | "dark" = "light") {
  void pageNum;
  pdfDoc = doc;
  pdfTheme = theme;
  if (pdfPage === 0) {
    pdfPage = 1;
  } else if (!pageFresh) {
    doc.addPage();
    pdfPage++;
  }
  pageFresh = false;
  fill(doc, theme === "dark" ? FOREST_950 : IVORY);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
  drawLogo(doc, MARGIN, 12, theme === "dark");
}

function finishPage(doc: jsPDF, pageNum: number, theme: "light" | "dark" = "light") {
  void pageNum;
  void theme;
  pageFooter(doc, pdfPage, pdfTheme === "dark");
  pageFresh = false;
}

function breakPage(doc: jsPDF) {
  if (!pdfDoc) return CONTENT_TOP;
  pageFooter(doc, pdfPage, pdfTheme === "dark");
  doc.addPage();
  pdfPage++;
  pageFresh = true;
  fill(doc, pdfTheme === "dark" ? FOREST_950 : IVORY);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
  drawLogo(doc, MARGIN, 13, pdfTheme === "dark");
  return CONTENT_TOP;
}

function ensureSpace(doc: jsPDF, y: number, needed: number) {
  return y + needed > CONTENT_BOTTOM ? breakPage(doc) : y;
}

function sectionHeader(doc: jsPDF, kicker: string, title: string, y = 52, theme: "light" | "dark" = "light") {
  const titleColor = theme === "dark" ? IVORY : FOREST_900;
  font(doc, 11, "bold", GOLD);
  const kickerLines = doc.splitTextToSize(kicker.toUpperCase().split("").join(" "), CONTENT_W - 82) as string[];
  kickerLines.forEach((line, i) => doc.text(line, MARGIN, y + i * 5));

  const maxWidth = CONTENT_W - 10;
  let titleSize = 25;
  font(doc, titleSize, "bold", titleColor);
  let lines = doc.splitTextToSize(title, maxWidth) as string[];

  // Guard against long headings touching the right edge.
  while (lines.some((line) => doc.getTextWidth(line) > maxWidth) && titleSize > 18) {
    titleSize -= 1;
    font(doc, titleSize, "bold", titleColor);
    lines = doc.splitTextToSize(title, maxWidth) as string[];
  }

  const startY = y + 13 + Math.max(0, kickerLines.length - 1) * 5;
  const lh = titleSize * 0.43;
  lines.forEach((line, i) => doc.text(line, MARGIN, startY + i * lh));
  return startY + lines.length * lh + 6;
}

function addImage(
  doc: jsPDF,
  dataUrl: string | null,
  x: number,
  y: number,
  w: number,
  h: number,
  mode: "cover" | "contain" = "contain",
  bg: RGB | null = null,
) {
  if (!dataUrl) {
    fill(doc, FOREST_800);
    doc.rect(x, y, w, h, "F");
    return;
  }
  try {
    const type = dataUrl.includes("image/png") ? "PNG" : "JPEG";
    const props = doc.getImageProperties(dataUrl);
    const imgRatio = props.width / props.height;
    const boxRatio = w / h;
    let drawW = w;
    let drawH = h;
    if (mode === "contain") {
      if (imgRatio > boxRatio) {
        drawW = w;
        drawH = w / imgRatio;
      } else {
        drawH = h;
        drawW = h * imgRatio;
      }
      if (bg) {
        fill(doc, bg);
        doc.rect(x, y, w, h, "F");
      }
    } else if (imgRatio > boxRatio) {
      drawH = h;
      drawW = h * imgRatio;
    } else {
      drawW = w;
      drawH = w / imgRatio;
    }
    doc.addImage(dataUrl, type, x + (w - drawW) / 2, y + (h - drawH) / 2, drawW, drawH, imageAlias(dataUrl), "FAST");
  } catch {
    fill(doc, FOREST_800);
    doc.rect(x, y, w, h, "F");
  }
}

function drawOfficialGreenValleyLogo(
  doc: jsPDF,
  gvLogo: string | null,
  darkBackplate = false,
) {
  const x = PAGE_W - MARGIN - 62;
  const y = 6;
  const w = 74;
  const h = 27;
  if (darkBackplate) {
    fill(doc, FOREST_950);
    doc.roundedRect(x - 4, y - 3, w + 8, h + 6, 3, 3, "F");
  }
  if (gvLogo) {
    addImage(doc, gvLogo, x, y, w, h, "contain");
    return;
  }
  // Only used if the official image fails to load; keep plain text, not a fake logo mark.
  font(doc, 12, "bold", darkBackplate ? WHITE : FOREST_900);
  doc.text("GreenValley International", x, y + 9);
}

function chip(doc: jsPDF, label: string, x: number, y: number, color: "light" | "dark" = "light") {
  font(doc, 8.8, "bold", color === "dark" ? FOREST_100 : FOREST_700);
  const w = doc.getTextWidth(label) + 10;
  fill(doc, color === "dark" ? FOREST_800 : FOREST_100);
  doc.roundedRect(x, y, w, 8, 4, 4, "F");
  doc.text(label, x + 5, y + 5.7);
  return x + w + 3;
}

function card(doc: jsPDF, x: number, y: number, w: number, h: number, dark = false) {
  fill(doc, dark ? FOREST_900 : WHITE);
  doc.roundedRect(x, y, w, h, 3, 3, "F");
  stroke(doc, dark ? FOREST_700 : [224, 224, 214]);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y, w, h, 3, 3);
}

function drawSpecTable(doc: jsPDF, specs: { label: string; value: string }[], x: number, y: number, w: number, rowH = 11) {
  specs.forEach((s, i) => {
    fill(doc, i % 2 === 0 ? FOREST_100 : WHITE);
    doc.rect(x, y, w, rowH, "F");
    font(doc, 9.5, "normal", [75, 85, 80]);
    const labelLines = doc.splitTextToSize(s.label, w * 0.42) as string[];
    doc.text(labelLines[0], x + 4, y + 7.4);

    const maxValueWidth = w * 0.5;
    let valueSize = 9.5;
    font(doc, valueSize, "bold", FOREST_900);
    while (doc.getTextWidth(s.value) > maxValueWidth && valueSize > 7) {
      valueSize -= 0.5;
      font(doc, valueSize, "bold", FOREST_900);
    }
    const valueLines = doc.splitTextToSize(s.value, maxValueWidth) as string[];
    if (valueLines.length > 1 && doc.getTextWidth(s.value) > maxValueWidth) {
      font(doc, 7.5, "bold", FOREST_900);
      doc.text(valueLines[0], x + w - 4 - doc.getTextWidth(valueLines[0]), y + 5.2);
      doc.text(valueLines[1], x + w - 4 - doc.getTextWidth(valueLines[1]), y + 9.4);
    } else {
      doc.text(s.value, x + w - 4 - doc.getTextWidth(s.value), y + 7.4);
    }
    y += rowH;
  });
  return y;
}

function coverPage(doc: jsPDF, hero: string | null, gvLogo: string | null) {
  void hero;
  startPage(doc, 1, "dark");
  stroke(doc, FOREST_800);
  for (let r = 25; r < 165; r += 20) doc.circle(PAGE_W + 8, 112, r);

  drawOfficialGreenValleyLogo(doc, gvLogo, false);

  font(doc, 11, "bold", GOLD);
  doc.text("C O M P A N Y   P R O F I L E", MARGIN, 54);
  stroke(doc, GOLD);
  doc.setLineWidth(0.7);
  doc.line(MARGIN, 60, MARGIN + 36, 60);

  // Distribution badge
  fill(doc, FOREST_900);
  doc.roundedRect(MARGIN, 70, CONTENT_W, 20, 3, 3, "F");
  fill(doc, GOLD);
  doc.roundedRect(MARGIN, 70, 5, 20, 2.5, 2.5, "F");
  font(doc, 10, "bold", GOLD);
  doc.text("AUTHORIZED DISTRIBUTOR " + MID + " UGANDA", MARGIN + 12, 79);
  font(doc, 13, "bold", IVORY);
  doc.text("GreenValley International LiDAR equipment", MARGIN + 12, 86);

  font(doc, 52, "bold", IVORY);
  doc.text("GreenValley", MARGIN, 121);
  ink(doc, GOLD);
  doc.text("LiDAR", MARGIN, 143);
  font(doc, 34, "bold", FOREST_300);
  doc.text("Distribution.", MARGIN, 164);

  textBlock(
    doc,
    "Landgrid Uganda Limited supplies and supports GreenValley LiGrip handheld SLAM scanners, LiAir UAV LiDAR systems, LiMobile mobile mapping systems and LiDAR360 software across Uganda - backed by local training, deployment and after-sales support from Kampala.",
    MARGIN,
    180,
    112,
    11.5,
    FOREST_300,
  );

  // Bottom: product lines panel
  const bottomY = 216;
  const colW = (CONTENT_W - 12) / 3;
  const lines: Array<[string, string, string]> = [
    ["LiGrip", "Handheld SLAM LiDAR", "O2 " + MID + " O2 Lite"],
    ["LiAir", "UAV LiDAR systems", "Xmini " + MID + " X4 Plus " + MID + " H800 " + MID + " X3C-H"],
    ["LiMobile", "Mobile laser scanning", "M2 Lite " + MID + " M2 Pro"],
  ];
  lines.forEach(([name, desc, models], i) => {
    const cx = MARGIN + i * (colW + 6);
    fill(doc, FOREST_900);
    doc.roundedRect(cx, bottomY, colW, 40, 3, 3, "F");
    font(doc, 13, "bold", GOLD);
    doc.text(name, cx + 7, bottomY + 13);
    font(doc, 8.5, "normal", FOREST_100);
    const dl = doc.splitTextToSize(desc, colW - 14) as string[];
    dl.forEach((l, li) => doc.text(l, cx + 7, bottomY + 22 + li * 4));
    font(doc, 7, "bold", FOREST_300);
    const ml = doc.splitTextToSize(models, colW - 14) as string[];
    ml.forEach((l, li) => doc.text(l, cx + 7, bottomY + 31 + li * 3.5));
  });
  font(doc, 9.5, "normal", FOREST_300);
  doc.text(COMPANY.coordinates, MARGIN, 274);
  const right = `${COMPANY.email}  ${MID}  ${COMPANY.website}`;
  doc.text(right, PAGE_W - MARGIN - doc.getTextWidth(right), 274);
  finishPage(doc, 1, "dark");
}

function aboutPage(doc: jsPDF, img: string | null) {
  startPage(doc, 2);
  let y = sectionHeader(doc, "About Us", "Built on precision. Delivered with care.");
  const leftW = 100;
  y = textBlock(
    doc,
    "Landgrid Uganda Limited is a leading geospatial, surveying and engineering firm headquartered in Kampala, Uganda. Since 2012 we have combined African expertise with world-class technology to deliver data that stands up to demanding standards.",
    MARGIN,
    y + 5,
    leftW,
    13,
  );
  y = textBlock(
    doc,
    "From single parcel boundary surveys to national infrastructure corridors, our registered surveyors, GIS specialists and engineers deliver sub-centimetre accuracy with rigorous quality control.",
    MARGIN,
    y + 8,
    leftW,
    13,
  );
  addImage(doc, img, 124, 55, 66, 80);
  font(doc, 9.5, "bold", FOREST_700);
  doc.text("FIELD OPERATIONS - UGANDA", 124, 145);

  const cardY = 168;
  card(doc, MARGIN, cardY, 86, 46, true);
  card(doc, MARGIN + 92, cardY, 86, 46, true);
  font(doc, 13, "bold", GOLD);
  doc.text("OUR MISSION", MARGIN + 8, cardY + 13);
  textBlock(doc, "To empower confident land and infrastructure decisions with precise, accessible and timely geospatial data.", MARGIN + 8, cardY + 24, 70, 10.5, FOREST_100);
  doc.text("OUR VISION", MARGIN + 100, cardY + 13);
  textBlock(doc, "To be East Africa's most trusted geospatial partner, mapping the future of a developing continent.", MARGIN + 100, cardY + 24, 70, 10.5, FOREST_100);

  fill(doc, FOREST_950);
  doc.roundedRect(MARGIN, 228, CONTENT_W, 34, 3, 3, "F");
  const cw = CONTENT_W / STATS.length;
  STATS.forEach((s, i) => {
    const cx = MARGIN + i * cw + cw / 2;
    font(doc, 19, "bold", GOLD);
    const value = `${s.value}${s.suffix}`;
    doc.text(value, cx - doc.getTextWidth(value) / 2, 242);
    font(doc, 7.8, "normal", FOREST_300);
    const label = s.label.toUpperCase();
    doc.text(label, cx - doc.getTextWidth(label) / 2, 253);
  });
  finishPage(doc, 2);
}

function servicesPage(doc: jsPDF, pageNum: number, items: typeof SERVICES, titleSuffix: string) {
  startPage(doc, pageNum);
  let y = sectionHeader(doc, "Our Services", `End-to-end geospatial solutions ${titleSuffix}`);
  const cardW = (CONTENT_W - 8) / 2;
  const cardH = 78;
  let cursorY = y + 8;
  let col = 0;
  items.forEach((s) => {
    if (col === 0) cursorY = ensureSpace(doc, cursorY, cardH);
    const x = MARGIN + col * (cardW + 8);
    const cy = cursorY;
    card(doc, x, cy, cardW, cardH);
    font(doc, 21, "bold", [214, 212, 198]);
    doc.text(s.index, x + cardW - doc.getTextWidth(s.index) - 8, cy + 15);
    fill(doc, GOLD);
    doc.rect(x + 8, cy + 8, 12, 1.5, "F");
    font(doc, 14, "bold", FOREST_900);
    const tl = doc.splitTextToSize(s.title, cardW - 24) as string[];
    doc.text(tl, x + 8, cy + 21);
    textBlock(doc, s.description, x + 8, cy + 38, cardW - 16, 10.3, [75, 84, 79]);
    let cx = x + 8;
    s.tags.slice(0, 3).forEach((t) => {
      if (cx < x + cardW - 26) cx = chip(doc, t, cx, cy + cardH - 13);
    });
    if (col === 1) {
      col = 0;
      cursorY += cardH + 10;
    } else {
      col = 1;
    }
  });
  finishPage(doc, pageNum);
}

function whyPage(doc: jsPDF) {
  startPage(doc, 5);
  let y = sectionHeader(doc, "Why Landgrid", "Why industry leaders choose us.");
  const w = (CONTENT_W - 10) / 2;
  const h = 50;
  let cursorY = y + 8;
  let col = 0;
  VALUES.forEach((v) => {
    if (col === 0) cursorY = ensureSpace(doc, cursorY, h);
    const x = MARGIN + col * (w + 10);
    const cy = cursorY;
    card(doc, x, cy, w, h, true);
    fill(doc, GOLD);
    doc.circle(x + 12, cy + 13, 3.3, "F");
    font(doc, 13, "bold", IVORY);
    doc.text(v.title, x + 22, cy + 15);
    textBlock(doc, v.text, x + 8, cy + 27, w - 16, 10.5, FOREST_300);
    if (col === 1) {
      col = 0;
      cursorY += h + 8;
    } else {
      col = 1;
    }
  });
  finishPage(doc, 5);
}


function distributorPage(doc: jsPDF, gvLogo: string | null, productImg: string | null) {
  startPage(doc, 6, "dark");
  drawOfficialGreenValleyLogo(doc, gvLogo, false);
  let y = sectionHeader(doc, "Authorized GreenValley Distributor", "GreenValley LiDAR products, supplied and supported in Uganda.", 52, "dark");
  addImage(doc, productImg, MARGIN, y + 6, 78, 84, "contain", IVORY);
  y = textBlock(
    doc,
    "Landgrid Uganda Limited is an authorized distributor of GreenValley International products in Uganda. We supply LiGrip handheld SLAM scanners, LiAir UAV LiDAR systems, LiMobile mobile laser scanning systems and LiDAR360 software, backed by local product guidance, deployment support and operator training from our Kampala office.",
    MARGIN + 90,
    y + 12,
    CONTENT_W - 94,
    11.5,
    FOREST_100,
  );
  const benefits = ["LiGrip handheld SLAM", "LiAir UAV LiDAR", "LiMobile MLS", "LiDAR360 software", "Operator training", "Local technical support"];
  let by = Math.max(y + 8, 150);
  benefits.forEach((b, i) => {
    const x = MARGIN + 90 + (i % 2) * 44;
    const cy = by + Math.floor(i / 2) * 14;
    fill(doc, FOREST_900);
    doc.roundedRect(x, cy, 42, 11, 3, 3, "F");
    font(doc, 7.8, "bold", GOLD_LIGHT);
    const ln = doc.splitTextToSize(b, 38) as string[];
    doc.text(ln[0], x + 4, cy + 7.4);
  });
  const panelY = Math.max(by + 50, 232);
  fill(doc, FOREST_900);
  doc.roundedRect(MARGIN, panelY, CONTENT_W, 30, 3, 3, "F");
  font(doc, 10.5, "bold", GOLD);
  doc.text("PRODUCT SELECTION  ·  DEPLOYMENT  ·  TRAINING  ·  AFTER-SALES SUPPORT", MARGIN + 8, panelY + 12);
  textBlock(doc, "Talk to our Kampala team for GreenValley pricing, demonstrations and project deployment support across Uganda.", MARGIN + 8, panelY + 21, CONTENT_W - 16, 10, FOREST_100);
  finishPage(doc, 6, "dark");
}

function libaseOverviewPage(doc: jsPDF, receiver: string | null) {
  startPage(doc, 7);
  let y = sectionHeader(doc, "Technology Spotlight", "LiBase2 RTK GNSS System");
  addImage(doc, receiver, 122, y + 2, 68, 84);
  textBlock(doc, LIBASE2.subtitle.toUpperCase(), MARGIN, y + 4, 96, 11, FOREST_500, "bold");
  y = textBlock(doc, LIBASE2.intro, MARGIN, y + 14, 96, 11.5);
  y = Math.max(y + 8, y + 0);
  y = Math.max(y, 162);
  LIBASE2.features.slice(0, 4).forEach((f) => {
    fill(doc, GOLD);
    doc.circle(MARGIN + 3, y - 2, 1.5, "F");
    font(doc, 13, "bold", FOREST_900);
    const titleLines = doc.splitTextToSize(f.title, CONTENT_W - 14) as string[];
    titleLines.forEach((line, i) => doc.text(line, MARGIN + 10, y + i * 6));
    y = textBlock(doc, f.text, MARGIN + 10, y + titleLines.length * 6 + 1, CONTENT_W - 10, 10, [75, 84, 79]) + 4;
  });
  finishPage(doc, 7);
}

function libaseSpecsPage(doc: jsPDF) {
  startPage(doc, 8);
  let y = sectionHeader(doc, "Technical Specifications", "LiBase2 RTK field performance.");
  y += 4;
  y = drawSpecTable(doc, LIBASE2.specs, MARGIN, y, CONTENT_W, 12.5) + 14;
  font(doc, 13, "bold", GOLD);
  doc.text("RECOMMENDED INDUSTRIES", MARGIN, y);
  textBlock(doc, LIBASE2.industries.join("  ·  "), MARGIN, y + 11, CONTENT_W, 13, FOREST_700, "bold");
  finishPage(doc, 8);
}

function greenValleyCatalogPage(
  doc: jsPDF,
  pageNum: number,
  products: typeof GREENVALLEY_PRODUCTS,
  images: (string | null)[],
  gvLogo: string | null,
) {
  startPage(doc, pageNum);
  drawOfficialGreenValleyLogo(doc, gvLogo, false);
  let y = sectionHeader(
    doc,
    "Authorized GreenValley Distributor",
    `GreenValley product catalogue, part ${pageNum - 8}.`,
  );

  const cardH = 84;
  let cursorY = y;
  products.forEach((product, i) => {
    cursorY = ensureSpace(doc, cursorY, cardH);
    const x = MARGIN;
    const cy = cursorY;
    addImage(doc, images[i] || null, x, cy, 84, 76, "contain");

    const tx = x + 90;
    font(doc, 8.5, "bold", GOLD);
    doc.text(product.category.toUpperCase(), tx, cy + 10);
    const title = doc.splitTextToSize(product.name, CONTENT_W - 96) as string[];
    font(doc, 17, "bold", FOREST_900);
    title.forEach((line, li) => doc.text(line, tx, cy + 20 + li * 7));
    textBlock(doc, product.tagline, tx, cy + 33, CONTENT_W - 94, 10, [75, 84, 79]);

    const specs = product.technicalSpecs.slice(0, 6);
    const specY = cy + 46;
    specs.forEach((spec, si) => {
      const sx = tx + (si % 2) * 43;
      const sy = specY + Math.floor(si / 2) * 11;
      font(doc, 7.2, "normal", MUTED);
      doc.text(spec.label, sx, sy);
      font(doc, 7.6, "bold", FOREST_900);
      const wrapped = doc.splitTextToSize(spec.value, 38) as string[];
      doc.text(wrapped[0], sx, sy + 5.2);
    });
    stroke(doc, [220, 220, 210]);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, cursorY + cardH + 4, PAGE_W - MARGIN, cursorY + cardH + 4);
    cursorY += cardH + 10;
  });

  finishPage(doc, pageNum);
}

function greenValleySoftwarePage(doc: jsPDF, pageNum: number, gvLogo: string | null) {
  startPage(doc, pageNum);
  drawOfficialGreenValleyLogo(doc, gvLogo, false);
  let y = sectionHeader(doc, "GreenValley Software", "Processing, extraction and analysis platforms.");
  y += 8;

  GREENVALLEY_SOFTWARE.forEach((item, i) => {
    const cy = y + i * 40;
    card(doc, MARGIN, cy, CONTENT_W, 32, true);
    font(doc, 15, "bold", GOLD);
    doc.text(item.name, MARGIN + 10, cy + 12);
    textBlock(doc, item.tagline, MARGIN + 10, cy + 22, CONTENT_W - 20, 11, FOREST_100);
  });

  const ay = y + GREENVALLEY_SOFTWARE.length * 40 + 8;
  card(doc, MARGIN, ay, CONTENT_W, 40);
  font(doc, 12, "bold", GOLD);
  doc.text("RECOMMENDED APPLICATIONS", MARGIN + 10, ay + 13);
  let cx = MARGIN + 10;
  let cy = ay + 21;
  GREENVALLEY_APPLICATIONS.forEach((app) => {
    cx = chip(doc, app, cx, cy);
    if (cx > PAGE_W - 55) {
      cx = MARGIN + 10;
      cy += 11;
    }
  });

  finishPage(doc, pageNum);
}

function ligripOverviewPage(doc: jsPDF, pageNum: number, product: typeof LIGRIP_O2_LITE, img: string | null) {
  startPage(doc, pageNum);
  let y = sectionHeader(doc, "LiGrip Series", `${product.name}: ${product.subtitle}`);
  addImage(doc, img, MARGIN, y + 2, CONTENT_W, 88, "contain");
  y = textBlock(doc, product.intro, MARGIN, y + 98, CONTENT_W, 11);
  y += 8;
  product.features.slice(0, 3).forEach((f) => {
    fill(doc, GOLD);
    doc.circle(MARGIN + 3, y - 2, 1.4, "F");
    font(doc, 13, "bold", FOREST_900);
    const titleLines = doc.splitTextToSize(f.title, CONTENT_W - 14) as string[];
    titleLines.forEach((line, i) => doc.text(line, MARGIN + 10, y + i * 6));
    y = textBlock(doc, f.text, MARGIN + 10, y + titleLines.length * 6 + 1, CONTENT_W - 10, 10, [75, 84, 79]) + 4;
  });
  finishPage(doc, pageNum);
}

function ligripSpecsPage(doc: jsPDF, pageNum: number, product: typeof LIGRIP_O2_LITE) {
  startPage(doc, pageNum);
  let y = sectionHeader(doc, "Specifications", `${product.name} package and applications.`);
  fill(doc, FOREST_100);
  doc.roundedRect(MARGIN, y + 4, CONTENT_W, 28, 3, 3, "F");
  font(doc, 11, "bold", FOREST_700);
  doc.text("PACKAGE INCLUDES", MARGIN + 8, y + 15);
  textBlock(doc, product.packageIncludes, MARGIN + 8, y + 24, CONTENT_W - 16, 11, INK);
  y += 38;
  y = drawSpecTable(doc, product.specs, MARGIN, y, CONTENT_W, 10.5) + 8;
  y = ensureSpace(doc, y, 42);
  font(doc, 12, "bold", GOLD);
  doc.text("COLLECTION MODES", MARGIN, y);
  y += 8;
  let cx = MARGIN;
  product.collectionModes.forEach((mode) => {
    cx = chip(doc, mode, cx, y);
    if (cx > PAGE_W - 60) {
      cx = MARGIN;
      y += 12;
    }
  });
  y += 16;
  y = ensureSpace(doc, y, 26);
  font(doc, 12, "bold", GOLD);
  doc.text("APPLICATION SCENARIOS", MARGIN, y);
  textBlock(doc, product.applications.join("  ·  "), MARGIN, y + 10, CONTENT_W, 12, FOREST_700, "bold");
  finishPage(doc, pageNum);
}

function ligripComparisonPage(doc: jsPDF) {
  startPage(doc, 18);
  let y = sectionHeader(doc, "Equipment Comparison", "LiGrip O2 Lite vs LiGrip O2.");
  const rows: Array<[string, string, string]> = [
    ["Weight", "1.3 kg", "2.2 kg"],
    ["Absolute Accuracy", "< 3 cm", "< 3 cm"],
    ["Repeatability", "-", "2 cm"],
    ["LiDAR Scan Rate", "200,000 pts/s", "640,000 pts/s"],
    ["Max Detection Range", "70 m", "300 m"],
    ["Panoramic Camera", "12 MP x 2", "12 MP x 3"],
    ["VSLAM Camera", "1.3 MP x 2", "1.3 MP x 2"],
    ["FOV", "Standard", "280 x 360"],
    ["Storage", "512 GB SSD", "512 GB SSD"],
    ["Collection Modes", "4 modes", "6 modes"],
  ];
  const c1 = 54;
  const c2 = (CONTENT_W - c1) / 2;
  y += 8;
  fill(doc, FOREST_950);
  doc.roundedRect(MARGIN, y, CONTENT_W, 12, 2, 2, "F");
  font(doc, 10.5, "bold", GOLD);
  doc.text("SPECIFICATION", MARGIN + 5, y + 8.2);
  font(doc, 10.5, "bold", IVORY);
  doc.text("O2 Lite", MARGIN + c1 + c2 / 2 - 12, y + 8.2);
  doc.text("O2", MARGIN + c1 + c2 + c2 / 2 - 5, y + 8.2);
  y += 14;
  rows.forEach((r, i) => {
    fill(doc, i % 2 === 0 ? FOREST_100 : WHITE);
    doc.rect(MARGIN, y, CONTENT_W, 10.5, "F");
    font(doc, 10, "bold", FOREST_900);
    doc.text(r[0], MARGIN + 5, y + 7.2);
    font(doc, 10, "normal", INK);
    doc.text(r[1], MARGIN + c1 + 8, y + 7.2);
    doc.text(r[2], MARGIN + c1 + c2 + 8, y + 7.2);
    y += 10.5;
  });
  y += 8;
  y = ensureSpace(doc, y, 46);
  card(doc, MARGIN, y, 86, 40, true);
  card(doc, MARGIN + 92, y, 86, 40, true);
  font(doc, 12.5, "bold", GOLD);
  doc.text("O2 Lite best for", MARGIN + 8, y + 11);
  textBlock(doc, "Compact all-scenario SLAM scanning for stockpiles, construction and real estate surveys.", MARGIN + 8, y + 21, 70, 10, FOREST_100);
  doc.text("O2 best for", MARGIN + 100, y + 11);
  textBlock(doc, "Flagship 300 m range scanning for utilities, tunnels, powerlines and topographic projects.", MARGIN + 100, y + 21, 70, 10, FOREST_100);
  finishPage(doc, 18);
}

function projectsPage(doc: jsPDF, imgs: (string | null)[]) {
  startPage(doc, 20, "dark");
  let y = sectionHeader(doc, "Featured Projects", "Work that shapes Uganda's future.", 52, "dark");
  PROJECTS.forEach((p, i) => {
    y = ensureSpace(doc, y, 60);
    addImage(doc, imgs[i], MARGIN, y + 4, 66, 38);
    font(doc, 10, "bold", GOLD);
    const metaLines = doc.splitTextToSize(`${p.category.toUpperCase()} · ${p.year}`, CONTENT_W - 84) as string[];
    metaLines.forEach((line, li) => doc.text(line, MARGIN + 76, y + 10 + li * 5));
    font(doc, 14, "bold", IVORY);
    const titleLines = doc.splitTextToSize(p.title, CONTENT_W - 84) as string[];
    titleLines.forEach((line, li) => doc.text(line, MARGIN + 76, y + 21 + li * 6));
    const descY = y + 23 + titleLines.length * 6;
    textBlock(doc, p.description, MARGIN + 76, descY, CONTENT_W - 80, 10.5, FOREST_300);
    font(doc, 9, "bold", FOREST_300);
    const loc = doc.splitTextToSize(`${p.location}  ·  ${p.area}`, CONTENT_W - 84) as string[];
    doc.text(loc[0], MARGIN + 76, y + 52);
    y += 60;
  });
  y = ensureSpace(doc, y, 24);
  textBlock(doc, "850+ completed projects span government, energy, transport, agriculture and private development across Uganda and East Africa.", MARGIN, y + 4, CONTENT_W, 12, FOREST_300, "normal", true);
  finishPage(doc, 20, "dark");
}

function processPage(doc: jsPDF) {
  startPage(doc, 21);
  let y = sectionHeader(doc, "Our Process", "A proven methodology, start to finish.");
  const w = (CONTENT_W - 18) / 4;
  PROCESS.forEach((p, i) => {
    const x = MARGIN + i * (w + 6);
    const cy = y + 6;
    card(doc, x, cy, w, 66);
    font(doc, 20, "bold", GOLD);
    doc.text(p.step, x + 7, cy + 15);
    font(doc, 12, "bold", FOREST_900);
    doc.text(p.title, x + 7, cy + 27);
    textBlock(doc, p.text, x + 7, cy + 36, w - 13, 9.6, INK);
  });
  y += 84;
  y = ensureSpace(doc, y, 48);
  card(doc, MARGIN, y, CONTENT_W, 42, true);
  font(doc, 12, "bold", GOLD);
  doc.text("QUALITY ASSURANCE", MARGIN + 10, y + 13);
  textBlock(doc, "Every deliverable passes a three-tier review: field QA, independent office check and professional sign-off by a registered surveyor.", MARGIN + 10, y + 24, CONTENT_W - 20, 11, FOREST_100);
  y += 54;
  y = ensureSpace(doc, y, 58);
  font(doc, 12.5, "bold", GOLD);
  doc.text("CLIENT VOICES", MARGIN, y);
  const quoteEnd = textBlock(doc, `"${TESTIMONIAL.quote}"`, MARGIN, y + 12, CONTENT_W, 12.5, FOREST_900, "bolditalic", true);
  const ay = quoteEnd + 5;
  font(doc, 11.5, "bold", FOREST_700);
  doc.text(TESTIMONIAL.author, MARGIN, ay);
  const authorW = doc.getTextWidth(TESTIMONIAL.author);
  font(doc, 10, "normal", MUTED);
  doc.text(`— ${TESTIMONIAL.role}`, MARGIN + authorW + 3, ay);
  finishPage(doc, 21);
}

function contactPage(doc: jsPDF) {
  startPage(doc, 22, "dark");
  let y = sectionHeader(doc, "Let's Work Together", "Ready to map the future?", 64, "dark");
  textBlock(doc, "Tell us about your parcel, corridor or city. Our consultants respond to every inquiry within one business day.", MARGIN, y + 6, CONTENT_W * 0.72, 11.5, FOREST_300);
  y += 28;
  const rows: Array<[string, string]> = [
    ["HEAD OFFICE", COMPANY.address],
    ["TELEPHONE", `${COMPANY.phone}  ·  ${COMPANY.phoneMobile}`],
    ["EMAIL", COMPANY.email],
    ["WEB", `www.${COMPANY.website}`],
    ["COORDINATES", `${COMPANY.coordinates} - Kampala`],
    ["OFFICE HOURS", "Monday - Friday, 08:00 - 17:30 EAT"],
  ];
  rows.forEach(([k, v]) => {
    stroke(doc, FOREST_800);
    doc.line(MARGIN, y, PAGE_W - MARGIN, y);
    font(doc, 8.5, "bold", GOLD);
    doc.text(k, MARGIN, y + 10);
    font(doc, 10.5, "normal", IVORY);
    const valueLines = doc.splitTextToSize(v, PAGE_W - MARGIN - (MARGIN + 58)) as string[];
    doc.text(valueLines[0], MARGIN + 58, y + 10);
    y += 17;
  });
  y = ensureSpace(doc, y, 42);
  fill(doc, GOLD);
  doc.roundedRect(MARGIN, y + 12, CONTENT_W, 26, 3, 3, "F");
  font(doc, 13, "bold", FOREST_950);
  doc.text("Precision Surveying. Smarter Mapping.", MARGIN + 9, y + 24);
  font(doc, 9.5, "normal", FOREST_950);
  doc.text("Serving Uganda & East Africa since 2012.", MARGIN + 9, y + 34);
  finishPage(doc, 22, "dark");
}

export async function generateProfilePDF(): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  pdfPage = 0;
  pageFresh = false;
  aliasMap.clear();
  landgridLogoData = await loadImage("images/landgrid-logo.png", 300, true);

  const [hero, aboutImg, receiver, p0, p1, p2, ligripLiteImg, ligripO2Img, gvLogo, ...gvImages] =
    await Promise.all([
      loadImage("images/hero.jpg"),
      loadImage("images/drone.jpg"),
      loadImage(LIBASE2.image),
            loadImage(PROJECTS[0].image),
      loadImage(PROJECTS[1].image),
      loadImage(PROJECTS[2].image),
      loadImage(LIGRIP_O2_LITE.image),
      loadImage(LIGRIP_O2.image),
      loadImage("images/greenvalley/greenvalley-logo.png", 400, true),
      ...GREENVALLEY_PRODUCTS.map((product) => loadImage(product.image)),
    ]);

  coverPage(doc, hero, gvLogo);
  aboutPage(doc, aboutImg);
  servicesPage(doc, 3, SERVICES.slice(0, 3), "- surveying and mapping.");
  servicesPage(doc, 4, SERVICES.slice(3), "- GIS and GreenValley equipment.");
  whyPage(doc);
  distributorPage(doc, gvLogo, gvImages[1] || null);
  libaseOverviewPage(doc, receiver);
  libaseSpecsPage(doc);
  greenValleyCatalogPage(doc, 9, GREENVALLEY_PRODUCTS.slice(0, 2), gvImages.slice(0, 2), gvLogo);
  greenValleyCatalogPage(doc, 10, GREENVALLEY_PRODUCTS.slice(2, 4), gvImages.slice(2, 4), gvLogo);
  greenValleyCatalogPage(doc, 11, GREENVALLEY_PRODUCTS.slice(4, 6), gvImages.slice(4, 6), gvLogo);
  greenValleyCatalogPage(doc, 12, GREENVALLEY_PRODUCTS.slice(6, 8), gvImages.slice(6, 8), gvLogo);
  greenValleySoftwarePage(doc, 13, gvLogo);
  ligripOverviewPage(doc, 14, LIGRIP_O2_LITE, ligripLiteImg);
  ligripSpecsPage(doc, 15, LIGRIP_O2_LITE);
  ligripOverviewPage(doc, 16, LIGRIP_O2, ligripO2Img);
  ligripSpecsPage(doc, 17, LIGRIP_O2);
  ligripComparisonPage(doc);
  projectsPage(doc, [p0, p1, p2]);
  processPage(doc);
  contactPage(doc);

  doc.save("Landgrid-Uganda-Limited-Company-Profile.pdf");
}