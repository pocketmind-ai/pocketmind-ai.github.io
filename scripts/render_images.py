#!/usr/bin/env python3
"""Build favicons and Open Graph images from the PocketMind mark.

The mark is composited as-is onto a white or light field. It is never
recolored, redrawn, or placed on a dark tile.
"""

import json
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
MARK = ROOT / "src" / "brand" / "mark-transparent.png"
FONT_WOFF = ROOT / "src" / "fonts" / "schibsted-grotesk-latin.woff2"
INK = (28, 33, 24)
WHITE = (255, 255, 255)
LIME_TOP = (238, 255, 194)
LIME_BOT = (212, 255, 107)


def static_font(weight: int, dest: Path) -> Path:
    if dest.exists():
        return dest
    font = TTFont(str(FONT_WOFF))
    inst = instantiateVariableFont(font, {"wght": weight})
    dest.parent.mkdir(parents=True, exist_ok=True)
    inst.save(str(dest))
    return dest


def paste_mark(canvas: Image.Image, box: tuple[int, int, int, int]) -> None:
    mark = Image.open(MARK).convert("RGBA")
    mark = mark.resize((box[2] - box[0], box[3] - box[1]), Image.Resampling.LANCZOS)
    canvas.paste(mark, (box[0], box[1]), mark)


def favicon(size: int, pad_ratio: float = 0.12) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), WHITE + (255,))
    inset = int(size * pad_ratio)
    paste_mark(canvas, (inset, inset, size - inset, size - inset))
    return canvas


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for word in words:
        trial = word if not cur else f"{cur} {word}"
        if draw.textlength(trial, font=font) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def og_image(title: str, font_path: Path) -> Image.Image:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), WHITE)
    draw = ImageDraw.Draw(img)
    split = 248
    for y in range(split, h):
        t = (y - split) / (h - split - 1)
        col = tuple(int(LIME_TOP[i] * (1 - t) + LIME_BOT[i] * t) for i in range(3))
        draw.line([(0, y), (w, y)], fill=col)
    base = img.convert("RGBA")
    paste_mark(base, (64, 48, 64 + 148, 48 + 148))
    img = base.convert("RGB")
    draw = ImageDraw.Draw(img)
    brand = ImageFont.truetype(str(font_path), 46)
    draw.text((236, 122), "PocketMind", font=brand, fill=INK, anchor="lm")
    small = ImageFont.truetype(str(font_path), 26)
    footer = "Early-access hybrid AI SOC assistant"
    max_w = 1072
    chosen = None
    lines: list[str] = []
    for size in (64, 56, 48, 42, 36, 32):
        font = ImageFont.truetype(str(font_path), size)
        lines = wrap(draw, title, font, max_w)
        widest = max(draw.textlength(line, font=font) for line in lines)
        if widest <= max_w and len(lines) <= 4:
            chosen = font
            break
    if chosen is None:
        chosen = ImageFont.truetype(str(font_path), 30)
        lines = wrap(draw, title, chosen, max_w)
    y = 292
    for line in lines[:4]:
        draw.text((64, y), line, font=chosen, fill=INK)
        y += int(chosen.size * 1.12)
    draw.text((64, 580), footer, font=small, fill=INK)
    return img


def main() -> None:
    docs = Path(sys.argv[1])
    pages = json.loads(Path(sys.argv[2]).read_text())
    assets = docs / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    font_path = static_font(620, Path("/tmp/pocketmind-schibsted-620.ttf"))

    for size, name in ((160, "mark-160.png"), (320, "mark-320.png")):
        mark = Image.open(MARK).convert("RGBA").resize((size, size), Image.Resampling.LANCZOS)
        mark.save(assets / name, optimize=True)

    favicon(32, 0.1).save(assets / "favicon-32.png", optimize=True)
    favicon(180, 0.12).save(assets / "apple-touch-icon.png", optimize=True)
    favicon(192, 0.12).save(assets / "icon-192.png", optimize=True)
    favicon(512, 0.12).save(assets / "icon-512.png", optimize=True)
    favicon(48, 0.1).save(
        docs / "favicon.ico",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )

    og_dir = assets / "og"
    og_dir.mkdir(parents=True, exist_ok=True)
    for page in pages:
        og_image(page["title"], font_path).save(og_dir / f"{page['id']}.png", optimize=True)


if __name__ == "__main__":
    main()
