import { jsPDF } from "jspdf";

type SlideBounds = {
  left: number;
  top: number;
  width: number;
  height: number;
  scaleX: number;
  scaleY: number;
};

const TARGET_W = 1920;
const TARGET_H = 1080;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseColor(color: string): { hexOrRgb: string; opacity: number } | null {
  if (!color || color === "transparent" || color === "none") return null;
  const rgbaMatch = color.match(/^rgba?\(([^)]+)\)$/i);
  if (!rgbaMatch) return { hexOrRgb: color, opacity: 1 };
  const parts = rgbaMatch[1].split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const r = Number(parts[0]);
  const g = Number(parts[1]);
  const b = Number(parts[2]);
  const a = parts.length >= 4 ? Number(parts[3]) : 1;
  if (Number.isNaN(a) || a <= 0.005) return null;
  return {
    hexOrRgb: `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`,
    opacity: Math.min(1, Math.max(0, a)),
  };
}

function parseObjectPosition(posStr: string): { xPct: number; yPct: number } {
  const tokens = posStr.trim().split(/\s+/);
  const toRatio = (tok: string | undefined, fallback: number): number => {
    if (!tok) return fallback;
    if (tok === "left" || tok === "top") return 0;
    if (tok === "center") return 0.5;
    if (tok === "right" || tok === "bottom") return 1;
    if (tok.endsWith("%")) return Math.min(1, Math.max(0, parseFloat(tok) / 100));
    return fallback;
  };
  return {
    xPct: toRatio(tokens[0], 0.5),
    yPct: toRatio(tokens[1] ?? tokens[0], 0.5),
  };
}

function applyTextTransform(text: string, transform: string): string {
  if (transform === "uppercase") return text.toUpperCase();
  if (transform === "lowercase") return text.toLowerCase();
  if (transform === "capitalize") {
    return text.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return text;
}

function extractRotationDeg(transform: string): number {
  if (!transform || transform === "none") return 0;
  const match = transform.match(/^matrix\(([^)]+)\)$/);
  if (!match) return 0;
  const [a, b] = match[1].split(",").map((v) => parseFloat(v.trim()));
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return (Math.atan2(b, a) * 180) / Math.PI;
}

async function loadDrawableImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function rasterizeImageToDataUrl(
  src: string,
  targetW: number,
  targetH: number,
  objectFit: string,
  objectPosition: string,
  cssFilter: string
): Promise<string | null> {
  const img = await loadDrawableImage(src);
  if (!img || !img.naturalWidth || !img.naturalHeight) return null;

  const w = Math.max(2, Math.round(targetW));
  const h = Math.max(2, Math.round(targetH));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  if (cssFilter && cssFilter !== "none") {
    ctx.filter = cssFilter;
  }

  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const { xPct, yPct } = parseObjectPosition(objectPosition);

  if (objectFit === "contain") {
    const scale = Math.min(w / nw, h / nh);
    const dw = nw * scale;
    const dh = nh * scale;
    const dx = (w - dw) * xPct;
    const dy = (h - dh) * yPct;
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    const scale = Math.max(w / nw, h / nh);
    const sw = w / scale;
    const sh = h / scale;
    const sx = Math.max(0, Math.min(nw - sw, (nw - sw) * xPct));
    const sy = Math.max(0, Math.min(nh - sh, (nh - sh) * yPct));
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  }

  try {
    const cleanPath = src.split("?")[0].toLowerCase();
    const keepAlpha = cleanPath.endsWith(".png") || cleanPath.endsWith(".svg") || src.startsWith("data:image/png") || src.startsWith("data:image/svg");
    return keepAlpha ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.92);
  } catch {
    return null;
  }
}

function splitLinearGradientFallback(bgImage: string): {
  angleDeg: number;
  stops: Array<{ offset: number; color: string; opacity: number }>;
} | null {
  if (!bgImage || !bgImage.includes("linear-gradient(")) return null;
  const start = bgImage.indexOf("linear-gradient(");
  if (start === -1) return null;
  let depth = 0;
  let end = -1;
  for (let i = start + "linear-gradient(".length; i < bgImage.length; i++) {
    if (bgImage[i] === "(") depth++;
    else if (bgImage[i] === ")") {
      if (depth === 0) {
        end = i;
        break;
      }
      depth--;
    }
  }
  if (end === -1) return null;
  const inner = bgImage.slice(start + "linear-gradient(".length, end);

  const parts: string[] = [];
  let cur = "";
  depth = 0;
  for (const ch of inner) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  if (parts.length < 2) return null;

  let angleDeg = 180;
  let stopStart = 0;
  if (parts[0].endsWith("deg")) {
    angleDeg = parseFloat(parts[0]) || 180;
    stopStart = 1;
  } else if (parts[0].startsWith("to ")) {
    const dir = parts[0].toLowerCase();
    if (dir.includes("right")) angleDeg = 90;
    else if (dir.includes("left")) angleDeg = 270;
    else if (dir.includes("top")) angleDeg = 0;
    stopStart = 1;
  }

  const rawStops = parts.slice(stopStart);
  const stops: Array<{ offset: number; color: string; opacity: number }> = [];
  rawStops.forEach((raw, idx) => {
    const colorMatch = raw.match(/(rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}|\btransparent\b)/i);
    const pctMatch = raw.match(/(\d+(?:\.\d+)?)%/);
    const parsed = colorMatch
      ? colorMatch[1].toLowerCase() === "transparent"
        ? { hexOrRgb: "rgb(0, 0, 0)", opacity: 0 }
        : parseColor(colorMatch[1])
      : null;
    if (!parsed) return;
    const offset = pctMatch
      ? Math.min(1, Math.max(0, parseFloat(pctMatch[1]) / 100))
      : rawStops.length > 1
        ? idx / (rawStops.length - 1)
        : 0;
    stops.push({ offset, color: parsed.hexOrRgb, opacity: parsed.opacity });
  });

  if (stops.length < 2) return null;
  return { angleDeg, stops };
}

function getTextLineSegments(
  textNode: Text,
  bounds: SlideBounds,
  textTransform: string
): Array<{ text: string; x: number; y: number; width: number }> {
  const raw = textNode.textContent ?? "";
  if (!raw.trim()) return [];

  const range = document.createRange();
  const lines: Array<{ text: string; minX: number; maxX: number; top: number; bottom: number }> = [];
  let currentLineText = "";
  let lineTop = Number.POSITIVE_INFINITY;
  let lineBottom = 0;
  let lineMinX = Number.POSITIVE_INFINITY;
  let lineMaxX = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\n" || ch === "\r") continue;
    range.setStart(textNode, i);
    range.setEnd(textNode, i + 1);
    const rects = range.getClientRects();
    if (!rects.length) continue;
    const r = rects[0];
    if (r.width === 0 && r.height === 0 && ch.trim() === "") continue;

    if (currentLineText && Math.abs(r.top - lineTop) > Math.max(4, r.height * 0.45)) {
      const cleaned = currentLineText.replace(/\s+/g, " ").trim();
      if (cleaned) {
        lines.push({
          text: applyTextTransform(cleaned, textTransform),
          minX: lineMinX,
          maxX: lineMaxX,
          top: lineTop,
          bottom: lineBottom,
        });
      }
      currentLineText = ch;
      lineTop = r.top;
      lineBottom = r.bottom;
      lineMinX = r.left;
      lineMaxX = r.right;
    } else {
      currentLineText += ch;
      lineTop = Math.min(lineTop, r.top);
      lineBottom = Math.max(lineBottom, r.bottom);
      lineMinX = Math.min(lineMinX, r.left);
      lineMaxX = Math.max(lineMaxX, r.right);
    }
  }

  const finalCleaned = currentLineText.replace(/\s+/g, " ").trim();
  if (finalCleaned && lineMinX < Number.POSITIVE_INFINITY) {
    lines.push({
      text: applyTextTransform(finalCleaned, textTransform),
      minX: lineMinX,
      maxX: lineMaxX,
      top: lineTop,
      bottom: lineBottom,
    });
  }

  range.detach?.();

  return lines.map((line) => ({
    text: line.text,
    x: (line.minX - bounds.left) * bounds.scaleX,
    y: (line.bottom - bounds.top) * bounds.scaleY - (line.bottom - line.top) * bounds.scaleY * 0.18,
    width: (line.maxX - line.minX) * bounds.scaleX,
  }));
}

function serializeInlineSvg(svgEl: SVGSVGElement, bounds: SlideBounds): string {
  const rect = svgEl.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return "";
  const x = (rect.left - bounds.left) * bounds.scaleX;
  const y = (rect.top - bounds.top) * bounds.scaleY;
  const w = rect.width * bounds.scaleX;
  const h = rect.height * bounds.scaleY;

  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.removeAttribute("class");
  clone.removeAttribute("style");
  clone.setAttribute("x", x.toFixed(2));
  clone.setAttribute("y", y.toFixed(2));
  clone.setAttribute("width", w.toFixed(2));
  clone.setAttribute("height", h.toFixed(2));
  if (!clone.getAttribute("viewBox")) {
    clone.setAttribute("viewBox", `0 0 ${rect.width.toFixed(2)} ${rect.height.toFixed(2)}`);
  }

  const serializer = new XMLSerializer();
  return serializer.serializeToString(clone);
}

export async function renderSlideToSvgString(
  slideEl: HTMLElement,
  options?: { width?: number; height?: number; standalone?: boolean; offsetX?: number; offsetY?: number }
): Promise<string> {
  const rect = slideEl.getBoundingClientRect();
  const targetW = options?.width ?? TARGET_W;
  const targetH = options?.height ?? TARGET_H;
  const bounds: SlideBounds = {
    left: rect.left,
    top: rect.top,
    width: rect.width || 1,
    height: rect.height || 1,
    scaleX: targetW / (rect.width || 1),
    scaleY: targetH / (rect.height || 1),
  };

  const defs: string[] = [];
  const layers: string[] = [];
  let uid = 0;

  const slideStyle = window.getComputedStyle(slideEl);
  const slideBg = parseColor(slideStyle.backgroundColor);
  layers.push(
    `<rect x="0" y="0" width="${targetW}" height="${targetH}" fill="${slideBg ? slideBg.hexOrRgb : "#181b16"}" />`
  );

  const walk = async (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parentEl = node.parentElement;
      if (!parentEl) return;
      const style = window.getComputedStyle(parentEl);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
        return;
      }
      const textColor = parseColor(style.color);
      if (!textColor) return;

      const segments = getTextLineSegments(node as Text, bounds, style.textTransform);
      if (!segments.length) return;

      const fontSize = (parseFloat(style.fontSize) || 14) * bounds.scaleY;
      const fontFamily = style.fontFamily || "sans-serif";
      const fontWeight = style.fontWeight || "400";
      const fontStyle = style.fontStyle === "italic" ? ' font-style="italic"' : "";
      const letterSpacingVal = parseFloat(style.letterSpacing);
      const letterSpacing =
        !Number.isNaN(letterSpacingVal) && letterSpacingVal !== 0
          ? ` letter-spacing="${(letterSpacingVal * bounds.scaleX).toFixed(2)}"`
          : "";
      const opacity = Number(style.opacity) < 1 ? ` fill-opacity="${Number(style.opacity).toFixed(2)}"` : "";

      for (const seg of segments) {
        layers.push(
          `<text x="${seg.x.toFixed(2)}" y="${seg.y.toFixed(2)}" fill="${textColor.hexOrRgb}"${
            textColor.opacity < 1 ? ` fill-opacity="${textColor.opacity.toFixed(2)}"` : opacity
          } font-family="${escapeXml(fontFamily)}" font-size="${fontSize.toFixed(2)}" font-weight="${escapeXml(
            fontWeight
          )}"${fontStyle}${letterSpacing}>${escapeXml(seg.text)}</text>`
        );
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
      return;
    }

    if (el instanceof SVGSVGElement) {
      const serialized = serializeInlineSvg(el, bounds);
      if (serialized) layers.push(serialized);
      return;
    }

    const elRect = el.getBoundingClientRect();
    const x = (elRect.left - bounds.left) * bounds.scaleX;
    const y = (elRect.top - bounds.top) * bounds.scaleY;
    const w = elRect.width * bounds.scaleX;
    const h = elRect.height * bounds.scaleY;

    const elOpacity = Number(style.opacity);
    const hasOpacityGroup = elOpacity < 0.999;
    const rotDeg = extractRotationDeg(style.transform);
    const hasRotation = Math.abs(rotDeg) > 0.25 && el.offsetWidth > 0 && el.offsetHeight > 0;

    let groupOpen = "";
    let groupClose = "";
    if (hasOpacityGroup || hasRotation) {
      const cx = x + w / 2;
      const cy = y + h / 2;
      const attrs = [
        hasOpacityGroup ? `opacity="${elOpacity.toFixed(2)}"` : "",
        hasRotation ? `transform="rotate(${rotDeg.toFixed(2)} ${cx.toFixed(2)} ${cy.toFixed(2)})"` : "",
      ]
        .filter(Boolean)
        .join(" ");
      groupOpen = `<g ${attrs}>`;
      groupClose = "</g>";
    }

    if (groupOpen) layers.push(groupOpen);

    // Unrotated dimensions for rotated stamps/folders
    const drawW = hasRotation ? el.offsetWidth * bounds.scaleX : w;
    const drawH = hasRotation ? el.offsetHeight * bounds.scaleY : h;
    const drawX = hasRotation ? x + (w - drawW) / 2 : x;
    const drawY = hasRotation ? y + (h - drawH) / 2 : y;
    const radius = Math.min(
      parseFloat(style.borderTopLeftRadius) * bounds.scaleX || 0,
      drawW / 2,
      drawH / 2
    );

    if (el instanceof HTMLImageElement && el.src && drawW > 0 && drawH > 0) {
      const dataUrl = await rasterizeImageToDataUrl(
        el.currentSrc || el.src,
        Math.min(TARGET_W, drawW),
        Math.min(TARGET_H, drawH),
        style.objectFit || "cover",
        style.objectPosition || "50% 50%",
        style.filter
      );
      if (dataUrl) {
        layers.push(
          `<image href="${dataUrl}" x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(
            2
          )}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />`
        );
      }
      if (groupClose) layers.push(groupClose);
      return;
    }

    if (el !== slideEl && drawW > 0.5 && drawH > 0.5) {
      const bgColor = parseColor(style.backgroundColor);
      const urlMatch = style.backgroundImage?.match(/url\(["']?([^"')]+)["']?\)/);

      if (urlMatch && urlMatch[1] && !urlMatch[1].startsWith("data:image/svg+xml")) {
        const dataUrl = await rasterizeImageToDataUrl(
          urlMatch[1],
          Math.min(TARGET_W, drawW),
          Math.min(TARGET_H, drawH),
          "cover",
          style.backgroundPosition || "50% 50%",
          style.filter
        );
        if (dataUrl) {
          layers.push(
            `<image href="${dataUrl}" x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(
              2
            )}" height="${drawH.toFixed(2)}" preserveAspectRatio="none" />`
          );
        }
      }

      if (bgColor) {
        layers.push(
          `<rect x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(
            2
          )}"${radius > 0.5 ? ` rx="${radius.toFixed(2)}"` : ""} fill="${bgColor.hexOrRgb}"${
            bgColor.opacity < 1 ? ` fill-opacity="${bgColor.opacity.toFixed(2)}"` : ""
          } />`
        );
      }

      const grad = splitLinearGradientFallback(style.backgroundImage || "");
      if (grad) {
        const gid = `grad_${++uid}`;
        const rad = ((grad.angleDeg - 90) * Math.PI) / 180;
        const x1 = 50 - Math.cos(rad) * 50;
        const y1 = 50 - Math.sin(rad) * 50;
        const x2 = 50 + Math.cos(rad) * 50;
        const y2 = 50 + Math.sin(rad) * 50;
        const stopsXml = grad.stops
          .map(
            (s) =>
              `<stop offset="${(s.offset * 100).toFixed(1)}%" stop-color="${s.color}" stop-opacity="${s.opacity.toFixed(
                2
              )}" />`
          )
          .join("");
        defs.push(
          `<linearGradient id="${gid}" x1="${x1.toFixed(1)}%" y1="${y1.toFixed(1)}%" x2="${x2.toFixed(
            1
          )}%" y2="${y2.toFixed(1)}%">${stopsXml}</linearGradient>`
        );
        layers.push(
          `<rect x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(
            2
          )}"${radius > 0.5 ? ` rx="${radius.toFixed(2)}"` : ""} fill="url(#${gid})" />`
        );
      }

      // Borders
      const bt = parseFloat(style.borderTopWidth) * bounds.scaleY || 0;
      const br = parseFloat(style.borderRightWidth) * bounds.scaleX || 0;
      const bb = parseFloat(style.borderBottomWidth) * bounds.scaleY || 0;
      const bl = parseFloat(style.borderLeftWidth) * bounds.scaleX || 0;

      const cTop = parseColor(style.borderTopColor);
      const cRight = parseColor(style.borderRightColor);
      const cBottom = parseColor(style.borderBottomColor);
      const cLeft = parseColor(style.borderLeftColor);

      if (
        bt > 0.3 &&
        Math.abs(bt - br) < 0.5 &&
        Math.abs(bt - bb) < 0.5 &&
        Math.abs(bt - bl) < 0.5 &&
        cTop
      ) {
        layers.push(
          `<rect x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(2)}" height="${drawH.toFixed(
            2
          )}"${radius > 0.5 ? ` rx="${radius.toFixed(2)}"` : ""} fill="none" stroke="${cTop.hexOrRgb}"${
            cTop.opacity < 1 ? ` stroke-opacity="${cTop.opacity.toFixed(2)}"` : ""
          } stroke-width="${bt.toFixed(2)}" />`
        );
      } else {
        if (bt > 0.3 && cTop) {
          layers.push(
            `<line x1="${drawX.toFixed(2)}" y1="${drawY.toFixed(2)}" x2="${(drawX + drawW).toFixed(
              2
            )}" y2="${drawY.toFixed(2)}" stroke="${cTop.hexOrRgb}" stroke-opacity="${cTop.opacity.toFixed(
              2
            )}" stroke-width="${bt.toFixed(2)}" />`
          );
        }
        if (br > 0.3 && cRight) {
          layers.push(
            `<line x1="${(drawX + drawW).toFixed(2)}" y1="${drawY.toFixed(2)}" x2="${(drawX + drawW).toFixed(
              2
            )}" y2="${(drawY + drawH).toFixed(2)}" stroke="${cRight.hexOrRgb}" stroke-opacity="${cRight.opacity.toFixed(
              2
            )}" stroke-width="${br.toFixed(2)}" />`
          );
        }
        if (bb > 0.3 && cBottom) {
          layers.push(
            `<line x1="${drawX.toFixed(2)}" y1="${(drawY + drawH).toFixed(2)}" x2="${(drawX + drawW).toFixed(
              2
            )}" y2="${(drawY + drawH).toFixed(2)}" stroke="${cBottom.hexOrRgb}" stroke-opacity="${cBottom.opacity.toFixed(
              2
            )}" stroke-width="${bb.toFixed(2)}" />`
          );
        }
        if (bl > 0.3 && cLeft) {
          layers.push(
            `<line x1="${drawX.toFixed(2)}" y1="${drawY.toFixed(2)}" x2="${drawX.toFixed(2)}" y2="${(
              drawY + drawH
            ).toFixed(2)}" stroke="${cLeft.hexOrRgb}" stroke-opacity="${cLeft.opacity.toFixed(
              2
            )}" stroke-width="${bl.toFixed(2)}" />`
          );
        }
      }
    }

    const shouldClip = el !== slideEl && style.overflow === "hidden" && drawW > 1 && drawH > 1;
    if (shouldClip) {
      const cid = `clip_${++uid}`;
      defs.push(
        `<clipPath id="${cid}"><rect x="${drawX.toFixed(2)}" y="${drawY.toFixed(2)}" width="${drawW.toFixed(
          2
        )}" height="${drawH.toFixed(2)}"${radius > 0.5 ? ` rx="${radius.toFixed(2)}"` : ""} /></clipPath>`
      );
      layers.push(`<g clip-path="url(#${cid})">`);
    }

    for (const child of Array.from(el.childNodes)) {
      await walk(child);
    }

    if (shouldClip) layers.push("</g>");
    if (groupClose) layers.push(groupClose);
  };

  await walk(slideEl);

  const defsXml = defs.length ? `<defs>${defs.join("\n")}</defs>` : "";
  const innerGroup = `<g${
    options?.offsetX || options?.offsetY
      ? ` transform="translate(${options?.offsetX ?? 0} ${options?.offsetY ?? 0})"`
      : ""
  }>${defsXml}\n${layers.join("\n")}\n</g>`;

  if (options?.standalone === false) {
    return innerGroup;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${targetW}" height="${targetH}" viewBox="0 0 ${targetW} ${targetH}">\n${innerGroup}\n</svg>`;
}

export function triggerDownload(filename: string, content: BlobPart, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportStandaloneSvgElement(svgEl: SVGSVGElement, filename: string) {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  if (!clone.getAttribute("width")) {
    const vb = clone.viewBox?.baseVal;
    clone.setAttribute("width", String(vb?.width || 1200));
    clone.setAttribute("height", String(vb?.height || 720));
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
  triggerDownload(filename, xml, "image/svg+xml;charset=utf-8");
}

async function renderSlideToCanvas(slideEl: HTMLElement): Promise<HTMLCanvasElement | null> {
  const svgString = await renderSlideToSvgString(slideEl);
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = await loadDrawableImage(url);
  URL.revokeObjectURL(url);
  if (!img) return null;

  const canvas = document.createElement("canvas");
  canvas.width = TARGET_W;
  canvas.height = TARGET_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#141712";
  ctx.fillRect(0, 0, TARGET_W, TARGET_H);
  ctx.drawImage(img, 0, 0, TARGET_W, TARGET_H);
  return canvas;
}

export async function exportSlideAsPng(slideEl: HTMLElement, filename: string) {
  const canvas = await renderSlideToCanvas(slideEl);
  if (!canvas) return;
  canvas.toBlob((blob) => {
    if (blob) triggerDownload(filename, blob, "image/png");
  }, "image/png");
}

export async function exportDeckAsPdf(
  slideEls: HTMLElement[],
  filename: string,
  onProgress?: (pageIndex: number, total: number) => void
): Promise<void> {
  if (!slideEls.length) return;
  const PAGE_W = 960;
  const PAGE_H = 540;
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: [PAGE_W, PAGE_H],
    compress: true,
  });

  pdf.setProperties({
    title: "Ink & Iron — WWII Concept Pitch Deck",
    subject: "10-Slide Multi-Theater Campaign Pitch (1941–1945)",
    creator: "Ink & Iron Concept Deck",
  });

  for (let i = 0; i < slideEls.length; i++) {
    onProgress?.(i + 1, slideEls.length);
    const canvas = await renderSlideToCanvas(slideEls[i]);
    if (!canvas) continue;
    const dataUrl = canvas.toDataURL("image/jpeg", 0.93);
    if (i > 0) {
      pdf.addPage([PAGE_W, PAGE_H], "landscape");
    }
    pdf.addImage(dataUrl, "JPEG", 0, 0, PAGE_W, PAGE_H, undefined, "FAST");
  }

  pdf.save(filename);
}
