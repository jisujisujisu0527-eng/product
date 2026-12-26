#!/usr/bin/env python3
"""dailybible.uk — builds the free lock-screen wallpapers in assets/wallpapers/.

Source artwork lives outside the web root (../renovation-draft, ../mascot-proposals
inside the workspace); this script composites each piece into a 1080x1920 (9:16)
JPEG and writes a 405x720 thumbnail next to it, so the gallery page stays light.

    python3 scripts/build-wallpapers.py

Every wallpaper is registered in wallpapers-data.js by hand — add the new id there
when you add a wallpaper here.
"""

import os
import random
import math

from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1920

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
WORK = os.path.dirname(ROOT)
OUT = os.path.join(ROOT, "assets", "wallpapers")
THUMBS = os.path.join(OUT, "thumbs")
FONT_DIR = os.path.join(WORK, "fonts")

SERIF = os.path.join(FONT_DIR, "EBGaramond.ttf")
KO = "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.ttf"

INK = (58, 46, 34)
MUTED = (124, 105, 80)
GOLD = (166, 128, 84)
CREAM = (251, 245, 233)


def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
    return f


def text_width(draw, text, f):
    box = draw.textbbox((0, 0), text, font=f)
    return box[2] - box[0]


def wrap(draw, text, f, max_width):
    """Break on spaces; Korean runs break at spaces too, which reads fine at these sizes."""
    words = text.split()
    lines, line = [], ""
    for w in words:
        test = (line + " " + w) if line else w
        if text_width(draw, test, f) <= max_width or not line:
            line = test
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def draw_block(img, y, text, f, fill, max_width=860, gap=1.35, tracking=0, align="center"):
    """Draws wrapped centred text and returns the y just below the block.
    A \n in `text` forces a line break (used to balance short Korean verses)."""
    draw = ImageDraw.Draw(img)
    lines = []
    for para in str(text).split("\n"):
        lines.extend(wrap(draw, para, f, max_width))
    for line in lines:
        w = text_width(draw, line, f)
        x = (W - w) / 2 if align == "center" else 120
        draw.text((x, y), line, font=f, fill=fill)
        y += f.size * gap
    return y


def draw_tracked(img, y, parts, f, fill, tracking=6):
    """Letter-spaced label. `parts` is text or a list of (text, font) pairs, so a
    Latin serif and a Korean face can sit on the same line."""
    if isinstance(parts, str):
        parts = [(parts, f)]
    draw = ImageDraw.Draw(img)
    runs = []
    for text, face in parts:
        for ch in text:
            runs.append((ch, face, draw.textlength(ch, font=face)))
    total = sum(r[2] for r in runs) + tracking * (len(runs) - 1)
    x = (W - total) / 2
    base = y
    for ch, face, w in runs:
        draw.text((x, y + (f.size - face.size) * 0.55), ch, font=face, fill=fill)
        x += w + tracking
    return base + f.size * 1.6


def paper_background(top, bottom, glow=None):
    img = Image.new("RGB", (W, H), top)
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / (H - 1)
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    if glow:
        g = Image.new("L", (W, H), 0)
        gd = ImageDraw.Draw(g)
        gd.ellipse(glow[0], fill=glow[1])
        g = g.filter(ImageFilter.GaussianBlur(120))
        warm = Image.new("RGB", (W, H), glow[2])
        img = Image.composite(warm, img, g)
    return img


def add_grain(img, amount=7):
    noise = Image.effect_noise((W, H), 42).convert("L")
    noise = noise.filter(ImageFilter.GaussianBlur(0.5))
    grain = Image.merge("RGB", (noise, noise, noise))
    return Image.blend(img, grain, amount / 100)


def brand_footer(img):
    f = font(SERIF, 26)
    draw = ImageDraw.Draw(img)
    label = "DAILYBIBLE.UK"
    widths = [draw.textlength(ch, font=f) for ch in label]
    tracking = 8
    total = sum(widths) + tracking * (len(label) - 1)
    x = (W - total) / 2
    for ch, w in zip(label, widths):
        draw.text((x, 1822), ch, font=f, fill=(150, 128, 102))
        x += w + tracking


def rule(img, y, width=180, fill=(196, 170, 132)):
    d = ImageDraw.Draw(img)
    d.line([((W - width) / 2, y), ((W + width) / 2, y)], fill=fill, width=2)


# ---------------------------------------------------------------- 01 lamp

def build_lamp():
    src = Image.open(os.path.join(WORK, "renovation-draft", "sample_shorts_9x16.png")).convert("RGB")
    img = src.resize((W, H), Image.LANCZOS)
    img = add_grain(img, 4)

    f_ref = font(SERIF, 27, 600)
    f_ko = font(KO, 50)
    f_en = font(SERIF, 35)

    y = draw_tracked(img, 300, "PSALM 119:105", f_ref, GOLD, tracking=5)
    y = draw_block(img, y + 8, "주의 말씀은 내 발에 등이요\n내 길에 빛이니이다", f_ko, INK, 900, 1.45)
    y = draw_block(img, y + 16, "Your word is a lamp to my feet, and a light for my path.",
                   f_en, MUTED, 780, 1.4)
    return img


# ------------------------------------------------------------- 02 toon walk

def build_toon():
    img = paper_background((253, 248, 236), (248, 238, 219))
    img = add_grain(img, 5)

    f_label = font(SERIF, 26, 600)
    f_title = font(KO, 82)
    f_sub = font(SERIF, 33)
    f_ko = font(KO, 38)
    f_en = font(SERIF, 30)

    draw_tracked(img, 250, [("MEDITATION TOON · ", f_label), ("묵상툰", font(KO, 30))], f_label, GOLD, tracking=4)
    y = draw_block(img, 306, "함께 걷는 하루", f_title, INK, 900, 1.25)
    draw_block(img, y + 6, "We do not walk it alone.", f_sub, MUTED, 800, 1.3)

    toon = Image.open(os.path.join(WORK, "renovation-draft", "toon_4cut_doodle.png")).convert("RGB")
    toon = toon.resize((936, 936), Image.LANCZOS)
    # Warm the comic's white paper to the wallpaper cream so the panels sit in
    # the page instead of glowing white.
    paper = Image.new("L", toon.size, 0)
    paper.paste(255, mask=toon.convert("L").point(lambda v: 255 if v > 236 else 0))
    paper = paper.filter(ImageFilter.GaussianBlur(1.2))
    toon = Image.composite(Image.new("RGB", toon.size, (252, 246, 232)), toon, paper)
    img.paste(toon, ((W - 936) // 2, 500))

    y = 1490
    y = draw_block(img, y, "수고하고 무거운 짐 진 자들아 다 내게로 오라", f_ko, INK, 860, 1.5)
    draw_block(img, y + 8, "Come to me, all you who labour and are heavily burdened.",
               f_en, MUTED, 820, 1.4)
    f_ref = font(SERIF, 24, 600)
    draw_tracked(img, 1672, "MATTHEW 11:28", f_ref, GOLD, tracking=4)
    brand_footer(img)
    return img


# -------------------------------------------------------------- 03 lantern

def build_lantern():
    # The mascot arrives on its own cream ground. Instead of pasting a square onto
    # a guessed colour, the wallpaper grows out of the artwork itself: the top and
    # bottom strips repeat the mascot's own first/last row, so no seam can show.
    mascot = Image.open(os.path.join(WORK, "mascot-proposals", "mascot_3_lantern_640.png")).convert("RGB")
    size = 880
    mascot = mascot.resize((size, size), Image.LANCZOS)
    top = 470
    img = Image.new("RGB", (W, H), mascot.getpixel((4, 4)))

    head = mascot.crop((0, 0, size, 1)).resize((W, top), Image.LANCZOS)
    img.paste(head, (0, 0))
    img.paste(mascot, ((W - size) // 2, top))
    tail = mascot.crop((0, size - 1, size, size)).resize((W, H - top - size), Image.LANCZOS)
    img.paste(tail, (0, top + size))

    # one soft light over the whole canvas keeps the two blurred strips and the
    # sharp artwork on the same tone
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse((180, 380, 900, 1300), fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    img = Image.composite(Image.new("RGB", (W, H), (255, 250, 235)), img, glow)
    img = add_grain(img, 3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 32)

    y = draw_tracked(img, 1382, [("PSALM 130:5 · ", f_label), ("시편 130:5", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 6, "나 곧 내 영혼이 여호와를 기다리며\n내가 그 말씀을 바라는도다",
                   f_ko, INK, 900, 1.45)
    draw_block(img, y + 12, "I wait for the LORD. My soul waits. I hope in his word.",
               f_en, MUTED, 800, 1.4)
    brand_footer(img)
    return img


# ------------------------------------------------------------- 04 strength

def build_strength():
    img = paper_background((254, 252, 245), (246, 236, 218),
                           glow=((-200, -260, 1280, 900), 190, (255, 247, 227)))
    img = add_grain(img, 5)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 52)
    f_en = font(SERIF, 36)

    rule(img, 600, 150)
    draw_tracked(img, 640, [("ISAIAH 40:31 · ", f_label), ("이사야 40:31", font(KO, 28))],
                 f_label, GOLD, tracking=4)

    y = draw_block(img, 730, "오직 여호와를 앙망하는 자는\n새 힘을 얻으리니",
                   f_ko, INK, 940, 1.55)
    y = draw_block(img, y + 30, "Those who wait for the LORD will renew their strength.",
                   f_en, MUTED, 780, 1.5)
    rule(img, y + 40, 150)
    brand_footer(img)
    return img


# ------------------------------------------------------------ 05 grace step

def build_grace_step():
    # The blog artwork of the day (watercolour: the lantern on a wet bench, light
    # breaking through). The landscape painting is mounted as a print on the paper
    # rather than cropped to fill a phone, so nothing is cut in half; the verse
    # below it runs into a short line of the reflection from the verse page.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-09-romans5-18-19.jpg")).convert("RGB")
    sw, sh = src.size
    art_w, art_h = 940, int(940 * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 252, 245), (247, 236, 216))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 290

    # soft drop shadow under the print
    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 50)
    f_en = font(SERIF, 33)
    f_reflect = font(KO, 34)

    draw_tracked(img, 224, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = art_y + art_h + 92
    y = draw_tracked(img, y, [("ROMANS 5:18\u201319 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 5:18~19", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 6, "\ud55c \uc0ac\ub78c\uc758 \uc21c\uc885\ud558\uc2ec\uc73c\ub85c\n\ub9ce\uc740 \uc0ac\ub78c\uc774 \uc758\uc778\uc774 \ub418\ub9ac\ub77c",
                   f_ko, INK, 940, 1.55)
    y = draw_block(img, y + 20, "Through the obedience of the one,\nmany will be made righteous.",
                   f_en, MUTED, 760, 1.42)
    rule(img, 1428, 150)
    draw_block(img, 1508, "\ud55c \uc0ac\ub78c\uc758 \uc21c\uc885\uc774 \ub2e4\uc2dc \uc0dd\uba85\uc758 \ubb38\uc744 \uc5f4\uc5c8\uc5b4\uc694.",
               f_reflect, (138, 116, 88), 820, 1.5)

    # a fine inset frame keeps the paper from reading as leftover space
    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    return img


def build_reign_in_life():
    # The blog artwork of the day (watercolour: a woman at a window at sunset, a
    # lantern on the sill). Same mount as yesterday — the painting sits on the
    # paper like a print, so the sunset is not cropped to a phone's shape.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-10-romans5-17.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 880
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (247, 233, 209))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 33)

    draw_tracked(img, 176, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = art_y + art_h + 78
    y = draw_tracked(img, y, [("ROMANS 5:17 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 5:17", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 4, "\ud55c \uc0ac\ub78c\uc758 \ubc94\uc8c4\ub97c \uc778\ud558\uc5ec \uc0ac\ub9dd\uc774\n\uadf8 \ud55c \uc0ac\ub78c\uc73c\ub85c \ub9d0\ubbf8\uc554\uc544 \uc655\ub178\ub987 \ud558\uc600\uc740\ucd09\n\ub354\uc6b1 \uc740\ud61c\uc640 \uc758\uc758 \uc120\ubb3c\uc744 \ub118\uce58\uac8c \ubc1b\ub294 \uc790\ub4e4\uc774\n\ud55c \ubd84 \uc608\uc218 \uadf8\ub9ac\uc2a4\ub3c4\ub85c \ub9d0\ubbf8\uc554\uc544\n\uc0dd\uba85 \uc548\uc5d0\uc11c \uc655\ub178\ub987 \ud558\ub9ac\ub85c\ub2e4",
                   f_ko, INK, 980, 1.5)
    y = draw_block(img, y + 14, "For if by the trespass of the one, death reigned through the one; much more will those who receive the abundance of grace and of the gift of righteousness reign in life through the one, Jesus Christ.",
                   f_en, MUTED, 860, 1.4)
    rule(img, 1500, 150)
    draw_block(img, 1556, "\uc624\ub298\uc740 \ub0b4 \uae30\ubd84\uc774 \ub098\ub97c \ub2e4\uc2a4\ub9ac\uc9c0 \ubabb\ud569\ub2c8\ub2e4.",
               f_reflect, (138, 116, 88), 820, 1.5)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    return img



def corner_mark(img):
    """A small, tidy mark in the corner so a shared picture still says where it
    came from. Quiet enough not to fight the verse."""
    f = font(SERIF, 20)
    draw = ImageDraw.Draw(img)
    label = "dailybible.uk"
    w = draw.textlength(label, font=f)
    draw.text((W - 66 - w, 1856), label, font=f, fill=(168, 146, 118))
    f2 = font(SERIF, 17)
    label2 = "@daily_bibleuk"
    w2 = draw.textlength(label2, font=f2)
    draw.text((W - 66 - w2, 1884), label2, font=f2, fill=(186, 166, 138))


def build_grace_gift():
    # The blog artwork of the day (the gift given after many mistakes). Mounted as
    # a print on cream paper like the other verse wallpapers, so the painting is
    # not cropped to a phone's shape.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-11-romans5-16.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 940
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 198

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 30)
    f_reflect = font(KO, 33)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 150, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = art_y + art_h + 76
    y = draw_tracked(img, y, [("ROMANS 5:16 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 5:16", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 6,
                   "\ub610 \uc774 \uc120\ubb3c\uc740 \ubc94\uc8c4\ud55c \ud55c \uc0ac\ub78c\uc73c\ub85c \ub9d0\ubbf8\uc554\uc740 \uac83\uacfc\n"
                   "\uac19\uc9c0 \uc544\ub2c8\ud558\ub2c8 \uc2ec\ud310\uc740 \ud55c \uc0ac\ub78c\uc744 \uc778\ud558\uc5ec \uc815\uc8c4\uc5d0\n"
                   "\uc774\ub974\ub7ec\uc73c\ub098 \uc740\uc0ac\ub294 \ub9ce\uc740 \ubc94\uc8c4\ub97c \uc778\ud558\uc5ec\n"
                   "\uc758\ub86d\ub2e4 \ud558\uc2ec\uc5d0 \uc774\ub984\uc774\ub2c8\ub77c",
                   f_ko, INK, 950, 1.5)
    y = draw_block(img, y + 14,
                   "The gift is not as through one who sinned; for the judgement\n"
                   "came by one to condemnation, but the free gift followed many\n"
                   "trespasses to justification.",
                   f_en, MUTED, 880, 1.4)
    rule(img, y + 62, 150)
    y = draw_block(img, y + 112, "\ud55c \ubc88\uc758 \uc2e4\uc218\uac00 \ub9c8\uc9c0\ub9c9 \ub9d0\uc774 \ub418\uc9c0 \uc54a\uc544\uc694.",
                   f_reflect, (138, 116, 88), 860, 1.5)
    draw_block(img, y + 8, "One mistake is not the last word — grace came after it, and still does.",
               f_reflect_en, (150, 128, 100), 760, 1.45)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    corner_mark(img)
    return img


def build_overflowing_grace():
    # The blog artwork of the day (the rainy London window at dusk, the open Bible
    # and the cuppa). Mounted as a print on cream paper like the other verse
    # wallpapers; the verse is the longest of the Romans series, so it is broken
    # by hand into four even lines that each stay inside the frame.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-12-romans5-15.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 186

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 45)
    f_en = font(SERIF, 32)
    f_reflect = font(KO, 36)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 120, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 66, [("ROMANS 5:15 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 5:15", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 4,
                   "\uadf8\ub7ec\ub098 \uc774 \uc740\uc0ac\ub294 \uadf8 \ubc94\uc8c4\uc640 \uac19\uc9c0 \uc544\ub2c8\ud558\ub2c8\n"
                   "\uace7 \ud55c \uc0ac\ub78c\uc758 \ubc94\uc8c4\ub97c \uc778\ud558\uc5ec \ub9ce\uc740 \uc0ac\ub78c\uc774 \uc8fd\uc5c8\uc740\uc989\n"
                   "\ub354\uc6b1 \ud558\ub098\ub2d8\uc758 \uc740\ud61c\uc640 \ub610\ub294 \ud55c \uc0ac\ub78c \uc608\uc218 \uadf8\ub9ac\uc2a4\ub3c4\uc758\n"
                   "\uc740\ud61c\ub85c \ub9d0\ubbf8\uc554\uc740 \uc120\ubb3c\uc774 \ub9ce\uc740 \uc0ac\ub78c\uc5d0\uac8c \ub118\ucce4\ub294\ub2c8\ub77c",
                   f_ko, INK, 1000, 1.55)
    y = draw_block(img, y + 16,
                   "But the free gift isn\u2019t like the trespass. For if by the trespass of the one\n"
                   "the many died, much more did the grace of God and the gift by the grace of\n"
                   "the one man, Jesus Christ, abound to the many.",
                   f_en, MUTED, 960, 1.4)

    rule(img, 1452, 150)
    y = draw_block(img, 1506, "\uc740\ud61c\ub294 \uc8c4\ubcf4\ub2e4 \uc870\uae08 \ud070 \uac83\uc774 \uc544\ub2c8\ub77c\n\ub118\uce58\ub294 \uac83\uc785\ub2c8\ub2e4.",
                   f_reflect, (138, 116, 88), 900, 1.5)
    draw_block(img, y + 12, "Grace is not a little more than the fall \u2014 it overflows past it.",
               f_reflect_en, (150, 128, 100), 820, 1.45)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    corner_mark(img)
    return img


def build_died_to_sin():
    # The blog artwork of the day (the rainy London window at dusk again, the lamp,
    # the open Bible and the cuppa). Mounted as a print on cream paper like the
    # other verse wallpapers. Romans 6:2 is short, so the verse gets a little more
    # air and the reflection carries the weight underneath it.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-13-romans6-2.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 300

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 50)
    f_en = font(SERIF, 32)
    f_reflect = font(KO, 38)
    f_reflect_en = font(SERIF, 28)

    draw_tracked(img, 226, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 92, [("ROMANS 6:2 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:2", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 10,
                   "\uadf8\ub7f4 \uc218 \uc5c6\ub290\ub2c8\ub77c \uc8c4\uc5d0 \ub300\ud558\uc5ec \uc8fd\uc740 \uc6b0\ub9ac\uac00\n"
                   "\uc5b4\uc9dc \uadf8 \uac00\uc6b4\ub370 \ub354 \uc0b4\ub9ac\uc694",
                   f_ko, INK, 960, 1.55)
    y = draw_block(img, y + 22,
                   "May it never be! We who died to sin,\nhow could we live in it any longer?",
                   f_en, MUTED, 880, 1.42)

    rule(img, 1378, 150)
    y = draw_block(img, 1436, "\uc8c4\ub294 \uc774\uc81c \ub0b4 \uc8fc\uc778\uc774 \uc544\ub2c8\uc5d0\uc694.",
                   f_reflect, (138, 116, 88), 900, 1.5)
    draw_block(img, y + 10, "Sin no longer gets to tell me who I am.",
               f_reflect_en, (150, 128, 100), 820, 1.45)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_newness_of_life():
    # The blog artwork of the day (the rainy London window at first light, the open
    # Bible and the lamp) mounted as a print on cream paper, with Romans 6:4.
    # The verse is long, so the Korean is broken into four balanced lines and the
    # English sits under it in three; the reflection closes the page.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-14-romans6-4.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 288

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 30)
    f_reflect = font(KO, 36)
    f_reflect_en = font(SERIF, 26)

    draw_tracked(img, 214, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 74, [("ROMANS 6:4 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:4", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 10,
                   "\uadf8\ub7ec\ubb34\ub85c \uc6b0\ub9ac\uac00 \uadf8\uc758 \uc8fd\uc73c\uc2ec\uacfc \ud569\ud558\uc5ec\n"
                   "\uc138\ub840\ub97c \ubc1b\uc73c\ub73c\ub85c \uadf8\uc640 \ud568\uaed8 \uc7a5\uc0ac\ub418\uc5c8\ub098\ub2c8\n"
                   "\uc774\ub294 \uc544\ubc84\uc9c0\uc758 \uc601\uad11\uc73c\ub85c \ub9d0\ubbf8\uc554\uc544 \uadf8\ub9ac\uc2a4\ub3c4\ub97c\n"
                   "\uc8fd\uc740 \uc790 \uac00\uc6b4\ub370\uc11c \uc0b4\ub9ac\uc2ec\uacfc \uac19\uc774 \uc6b0\ub9ac\ub85c \ub610\ud55c\n"
                   "\uc0c8 \uc0dd\uba85 \uac00\uc6b4\ub370\uc11c \ud589\ud558\uac8c \ud558\ub824 \ud568\uc774\ub2c8\ub77c",
                   f_ko, INK, 1000, 1.40)
    y = draw_block(img, y + 20,
                   "We were buried therefore with him through baptism into death,\n"
                   "that just as Christ was raised from the dead through the glory of the Father,\n"
                   "so we also might walk in newness of life.",
                   f_en, MUTED, 930, 1.36)

    rule(img, int(y) + 20, 150)
    y = draw_block(img, int(y) + 66, "\uc5b4\uc81c\ub294 \ubb34\ub364\uc5d0 \uc788\uace0, \uc624\ub298\uc740 \uc0c8 \uae38\uc785\ub2c8\ub2e4.",
                   f_reflect, (138, 116, 88), 900, 1.45)
    draw_block(img, y + 8, "Yesterday is in the ground; today is a new road.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_alive_to_god():
    # The blog artwork of the day (a London street after rain at first light, the
    # lantern on the sill, the open Bible and the cuppa) mounted as a print on
    # cream paper, with Romans 6:11. The verse breaks on its own clauses so no word
    # is left hanging at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-15-romans6-11.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 286

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 212, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 70, [("ROMANS 6:11 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:11", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 12,
                   "\uc774\uc640 \uac19\uc774 \ub108\ud76c\ub3c4 \ub108\ud76c \uc790\uc2e0\uc744\n"
                   "\uc8c4\uc5d0 \ub300\ud558\uc5ec\ub294 \uc8fd\uc740 \uc790\uc694\n"
                   "\uadf8\ub9ac\uc2a4\ub3c4 \uc608\uc218 \uc548\uc5d0\uc11c \ud558\ub098\ub2d8\uaed8 \ub300\ud558\uc5ec\ub294\n"
                   "\uc0b4\uc544 \uc788\ub294 \uc790\ub85c \uc5ec\uae38\uc9c0\uc5b4\ub2e4",
                   f_ko, INK, 980, 1.5)
    y = draw_block(img, y + 20,
                   "Thus consider yourselves also to be dead to sin,\n"
                   "but alive to God in Christ Jesus our Lord.",
                   f_en, MUTED, 900, 1.42)

    rule(img, int(y) + 24, 150)
    y = draw_block(img, int(y) + 70, "\uc138\uc0c1\uc758 \uc810\uc218\ud45c\uac00 \uc544\ub2c8\ub77c, \ud558\ub098\ub2d8 \uc55e\uc5d0 \uc0b4\uc544 \uc788\ub294 \ub098.",
                   f_reflect, (138, 116, 88), 900, 1.45)
    draw_block(img, y + 10, "Alive to God — not to the score sheet the world keeps.",
               f_reflect_en, (150, 128, 100), 840, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_nothing_can_separate():
    # The blog artwork of the day (a rainy London window over the Thames, the lamp,
    # the open Bible, a cuppa and a sleeping cat) mounted as a print on cream paper,
    # with Romans 8:38–39. The verse is the longest in the rotation, so the Korean
    # is broken by hand on its clauses into five lines and the English follows in
    # five; the reflection closes the page.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-16-romans8-38-39.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 212

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 29)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 132, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 58, [("ROMANS 8:38\u201339 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 8:38~39", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 12,
                   "\ub0b4\uac00 \ud655\uc2e0\ud558\ub178\ub2c8 \uc0ac\ub9dd\uc774\ub098 \uc0dd\uba85\uc774\ub098 \ucc9c\uc0ac\ub4e4\uc774\ub098\n"
                   "\uad8c\uc138\uc790\ub4e4\uc774\ub098 \ud604\uc7ac \uc77c\uc774\ub098 \uc7a5\ub798 \uc77c\uc774\ub098 \ub2a5\ub825\uc774\ub098\n"
                   "\ub192\uc74c\uc774\ub098 \uae4a\uc74c\uc774\ub098 \ub2e4\ub978 \uc544\ubb34 \ud53c\uc870\ubb3c\uc774\ub77c\ub3c4\n"
                   "\uc6b0\ub9ac\ub97c \uc6b0\ub9ac \uc8fc \uadf8\ub9ac\uc2a4\ub3c4 \uc608\uc218 \uc548\uc5d0 \uc788\ub294\n"
                   "\ud558\ub098\ub2d8\uc758 \uc0ac\ub791\uc5d0\uc11c \ub044\uc744 \uc218 \uc5c6\uc73c\ub9ac\ub77c",
                   f_ko, INK, 1000, 1.42)
    y = draw_block(img, y + 16,
                   "For I am persuaded that neither death, nor life, nor angels,\n"
                   "nor principalities, nor things present, nor things to come,\n"
                   "nor powers, nor height, nor depth, nor any other created thing\n"
                   "will be able to separate us from God\u2019s love\n"
                   "which is in Christ Jesus our Lord.",
                   f_en, MUTED, 980, 1.38)

    rule(img, int(y) + 20, 150)
    y = draw_block(img, int(y) + 62, "\uc8fc\ub2d8\uc758 \uc0ac\ub791\uc774 \ub2ff\uc9c0 \ubabb\ud560 \ub9cc\ud07c\n\uba40\ub9ac \ub5a8\uc5b4\uc9c8 \uacf3\uc740 \uc5c6\uc5b4\uc694.",
                   f_reflect, (138, 116, 88), 900, 1.42)
    draw_block(img, y + 8, "There is no distance you can fall that is farther than his love can reach.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_faithful_steward():
    # The blog artwork of the day (the rainy London window over the Thames at dusk,
    # the brass lamp, the open Bible and the cuppa) mounted as a print on cream
    # paper, with 1 Corinthians 4:1–2. The Korean is broken on its own clauses so
    # that no word is left hanging at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-17-1cor4-1-2.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("1 CORINTHIANS 4:1\u20132 \u00b7 ", f_label), ("\uace0\ub9b0\ub3c4\uc804\uc11c 4:1~2", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "\uc0ac\ub78c\uc774 \ub9c8\ub575\ud788 \uc6b0\ub9ac\ub97c \uadf8\ub9ac\uc2a4\ub3c4\uc758 \uc77c\uad70\uc774\uc694\n"
                   "\ud558\ub098\ub2d8\uc758 \ube44\ubc00\uc744 \ub9e1\uc740 \uc790\ub85c \uc5ec\uae38\uc9dc\uc5b4\ub2e4\n"
                   "\uadf8\ub9ac\uace0 \ub9e1\uc740 \uc790\ub4e4\uc5d0\uac8c \uad6c\ud560 \uac83\uc740 \ucda9\uc131\uc774\ub2c8\ub77c",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "So let a man think of us as Christ\u2019s servants\n"
                   "and stewards of God\u2019s mysteries.\n"
                   "Here, moreover, it is required of stewards\n"
                   "that they be found faithful.",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66, "\uc544\ubb34\ub3c4 \ubcf4\uc9c0 \uc54a\ub294 \uc791\uc740 \uc77c\uc774\n\ucda9\uc131\uc744 \uc790\ub77c\uac8c \ud558\ub294 \uc790\ub9ac\uc608\uc694.",
                   f_reflect, (138, 116, 88), 900, 1.42)
    draw_block(img, y + 8, "The work nobody sees is where faithfulness grows.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_united_with_christ():
    # The blog artwork of the day (a rainy window over the terrace roofs at dusk,
    # the brass lamp, the open Bible and two steaming cuppas) mounted as a print on
    # cream paper, with Romans 6:3. The Korean is broken at its own clause so that
    # no word is left hanging at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-19-romans6-3.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:3 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:3", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "\ubb34\ub987 \uadf8\ub9ac\uc2a4\ub3c4 \uc608\uc218\uc640 \ud569\ud558\uc5ec\n"
                   "\uc138\ub840\ub97c \ubc1b\uc740 \uc6b0\ub9ac\ub294 \uadf8\uc758 \uc8fd\uc73c\uc2ec\uacfc\n"
                   "\ud569\ud558\uc5ec \uc138\ub840 \ubc1b\uc740 \uc904\uc744 \uc54c\uc9c0 \ubabb\ud558\ub290\ub1e8",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "Or don\u2019t you know that all of us who were baptised\n"
                   "into Christ Jesus were baptised into his death?",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66, "억지로 무리에 끼려고 애쓰지 않아도 괜찮아요.\n"
                                      "이미 그리스도 예수와 하나로 이어져 있어요.",
                   f_reflect, (138, 116, 88), 900, 1.42)
    draw_block(img, y + 8, "You do not have to work your way into a crowd.\nYou are already joined to Christ Jesus.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_risen_with_christ():
    # The blog artwork of the day (a winter morning sun through a London window,
    # a little sprout in a terracotta pot, the open Bible and a steaming mug)
    # mounted as a print on cream paper, with Romans 6:5. The Korean is broken at
    # its own clause so that no word is left hanging at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-20-romans6-5.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:5 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:5", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "\ub9cc\uc77c \uc6b0\ub9ac\uac00 \uadf8\uc758 \uc8fd\uc73c\uc2ec\uc744 \ubcf8\ubc1b\uc544\n"
                   "\uc5f0\ud569\ud55c \uc790\uac00 \ub418\uc5c8\uc73c\uba74\n"
                   "\ub610\ud55c \uadf8\uc758 \ubd80\ud65c\uc744 \ubcf8\ubc1b\uc544\n"
                   "\uc5f0\ud569\ud55c \uc790\uac00 \ub418\ub9ac\ub77c",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "For if we have become united with him in the likeness\n"
                   "of his death, we will also be part of his resurrection;",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66, "내 의지로 일어서려 애쓰지 않아도 괜찮아요.\n"
                                      "그의 죽으심에 연합한 우리는 부활에도 연합했습니다.",
                   f_reflect, (138, 116, 88), 900, 1.42)
    draw_block(img, y + 8, "You do not have to haul yourself up by willpower.\nJoined to his death, you are joined to his resurrection too.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_no_longer_bound():
    # The blog artwork of the day (a rainy winter Monday evening at a London
    # window, an old brass key on the table, the open Bible, a cuppa and a brass
    # lamp) mounted as a print on cream paper, with Romans 6:6. The Korean is
    # broken at its own clause so that no word is left hanging at the end of a
    # line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-21-romans6-6.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:6 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:6", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "우리가 알거니와 우리 옛 사람이\n"
                   "예수와 함께 십자가에 못 박힌 것은\n"
                   "죄의 몸이 멸하여 다시는 우리가\n"
                   "죄에게 종노릇 하지 아니하려 함이니",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "knowing this, that our old man was crucified with him,\n"
                   "that the body of sin might be done away with,\n"
                   "so that we would no longer be in bondage to sin.",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66, "\uc790\ucc45\uc740 \ub098\ub97c \uc61b \uc8fc\uc778\uc5d0\uac8c \ubb36\uc5b4 \ub450\uc9c0\ub9cc,\n"
                                      "\uc2ed\uc790\uac00\ub294 \uc774\ubbf8 \uadf8 \uad8c\uc138\ub97c \ub05d\ub0c8\uc5b4\uc694.",
                   f_reflect, (138, 116, 88), 900, 1.42)
    draw_block(img, y + 8, "Self-blame ties you to an old master,\nbut the cross has already ended his claim.",
               f_reflect_en, (150, 128, 100), 860, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_justified_free():
    # The blog artwork of the day (a rainy Tuesday evening at a London window,
    # a brass lamp, the open Bible, a cuppa and an envelope whose seal has been
    # opened) mounted as a print on cream paper, with Romans 6:7. The Korean is
    # broken at its own clause so that no word is left hanging at the end of a
    # line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-22-romans6-7.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 33)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:7 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:7", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "\uc774\ub294 \uc8fd\uc740 \uc790\uac00 \uc8c4\uc5d0\uc11c \ubc97\uc5b4\ub098\n"
                   "\uc758\ub86d\ub2e4 \ud558\uc2ec\uc744 \uc5bb\uc5c8\uc74c\uc774\ub2c8\ub77c",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "For he who has died has been freed from sin.",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66,
                   "\uadf8\ub9ac\uc2a4\ub3c4\uc640 \ud568\uaed8 \uc8fd\uc740 \uc0ac\ub78c\uc740\n"
                   "\uc8c4\uc758 \ubd99\uc7a1\uc74c\uc5d0\uc11c \ubc97\uc5b4\ub0ac\uc744 \ubfd0 \uc544\ub2c8\ub77c,\n"
                   "\ud558\ub098\ub2d8\uc774 \uc774\ubbf8 \uc758\ub86d\ub2e4\uace0 \ud558\uc168\uc5b4\uc694.\n"
                   "\ub354\ub294 \uc815\uc8c4\uac10\uc758 \ubc95\uc815\uc5d0 \uc11c\uc9c0 \uc54a\uc544\ub3c4 \ub429\ub2c8\ub2e4.",
                   f_reflect, (138, 116, 88), 940, 1.42)
    draw_block(img, y + 8,
               "Not only freed from sin \u2014 God has already called you righteous.\nYou no longer have to stand trial before your own condemnation.",
               f_reflect_en, (150, 128, 100), 900, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_romans_6_8():
    # The blog artwork of the day (a rainy Christmas Eve eve at a London window,
    # the open Bible, a mug, a brass stand and a sprig) mounted as a print on
    # cream paper, with Romans 6:8. The Korean is broken at its own clause so
    # that no word is left hanging at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-23-romans6-8.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 46)
    f_en = font(SERIF, 33)
    f_reflect = font(KO, 37)
    f_reflect_en = font(SERIF, 27)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("\uc624\ub298\uc758 \ub9d0\uc500", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:8 \u00b7 ", f_label), ("\ub85c\ub9c8\uc11c 6:8", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "\ub9cc\uc77c \uc6b0\ub9ac\uac00 \uadf8\ub9ac\uc2a4\ub3c4\uc640 \ud568\uaed8 \uc8fd\uc5c8\uc73c\uba74\n"
                   "\ub610\ud55c \uadf8\uc640 \ud568\uaed8 \uc0b4 \uc904\uc744 \ubbfb\ub178\ub2c8",
                   f_ko, INK, 1000, 1.46)
    y = draw_block(img, y + 18,
                   "But if we died with Christ, we believe\nthat we will also live with him,",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 22, 150)
    y = draw_block(img, int(y) + 66,
                   "\uadf8\ub9ac\uc2a4\ub3c4\uc640 \ud568\uaed8 \uc8fd\uc740 \uac83\uc740 \ub05d\uc774 \uc544\ub2c8\uc5d0\uc694.\n"
                   "\uac19\uc740 \ubbfb\uc74c\uc774 \uc774\uc81c \uadf8 \uc0dd\uba85\uc73c\ub85c \uc6b0\ub9ac\ub97c \uc774\ub04c\uc5b4\uc694.\n"
                   "\uc624\ub298\uc740 \uc8fc\ub2d8\uc744 \uc704\ud574 \uc560\uc4f0\ub294 \ub0a0\uc774 \uc544\ub2c8\ub77c,\n"
                   "\uc8fc\ub2d8\uacfc \ud568\uaed8 \uc0ac\ub294 \ub0a0\uc785\ub2c8\ub2e4.",
                   f_reflect, (138, 116, 88), 940, 1.42)
    draw_block(img, y + 8,
               "Dying with Christ was not the end. The same faith carries us into his life.\nToday is a day to live with him, not just for him.",
               f_reflect_en, (150, 128, 100), 900, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_romans_6_9():
    # The blog artwork of the day (a rainy Christmas Eve at a London window, the
    # open Bible, a steaming cuppa, a brass lamp, a candle in a brass holder
    # and sprigs of holly) mounted as a print on cream paper, with Romans 6:9.
    # The Korean is broken at its own clause so that no word is left hanging
    # at the end of a line.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-24-romans6-9.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 35)
    f_reflect_en = font(SERIF, 26)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("오늘의 말씀", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:9 \u00b7 ", f_label), ("로마서 6:9", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "이는 그리스도께서 죽은 자 가운데서 사셨으매\n"
                   "다시 죽지 아니하시고 사망이 다시 그를\n"
                   "주장하지 못할 줄을 앎이로라",
                   f_ko, INK, 1000, 1.5)
    y = draw_block(img, y + 18,
                   "knowing that Christ, being raised from the dead, dies no more.\n"
                   "Death no longer has dominion over him!",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 26, 150)
    y = draw_block(img, int(y) + 70,
                   "그리스도는 잠깐 살아나신 것이 아니에요.\n"
                   "다시 죽지 아니하시니 사망이 그분을 다시 주장하지 못해요.\n"
                   "그 생명 안에 있는 우리도 다시 일어나요.",
                   f_reflect, (138, 116, 88), 940, 1.46)
    draw_block(img, y + 10,
               "Christ did not rise for a season. He dies no more, and death has no claim left on him.\nThe life he shares with you will not run out either.",
               f_reflect_en, (150, 128, 100), 920, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_once_for_all():
    # The blog artwork of the day (Christmas morning snow on the rooftops beyond a
    # sash window, the open Bible, a steaming mug, a brass lamp and a sprig of
    # holly) mounted as a print on cream paper, with Romans 6:10.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-25-romans6-10.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 44)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 36)
    f_reflect_en = font(SERIF, 26)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("오늘의 말씀", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:10 \u00b7 ", f_label), ("로마서 6:10", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "그의 죽으심은 죄에 대하여 단번에 죽으심이요\n"
                   "그의 살으심은 하나님께 대하여 살으심이니",
                   f_ko, INK, 1000, 1.5)
    y = draw_block(img, y + 18,
                   "For the death that he died, he died to sin one time;\n"
                   "but the life that he lives, he lives to God.",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 26, 150)
    y = draw_block(img, int(y) + 70,
                   "죄에 대하여 죽으신 것은 단번에 끝났어요.\n"
                   "이제 하나님께 대하여 사시는 그 생명은 끝이 없어요.\n"
                   "주님은 그 생명을 우리와 나누어 주십니다.",
                   f_reflect, (138, 116, 88), 940, 1.46)
    draw_block(img, y + 10,
               "He died to sin once, and that work is finished.\nThe life he lives to God never ends — and he shares it with you.",
               f_reflect_en, (150, 128, 100), 920, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def build_not_reign():
    # The blog artwork of the day (a snowy sash window over grey rooftops, a bed
    # with the duvet thrown back, an open Bible, a phone left on the cover and a
    # steaming mug on the bedside table) mounted as a print on cream paper, with
    # Romans 6:12.
    src = Image.open(os.path.join(WORK, "blog-posts", "blog-2026-12-26-romans6-12.jpg")).convert("RGB")
    sw, sh = src.size
    art_w = 1020
    art_h = int(art_w * sh / sw)
    art = src.resize((art_w, art_h), Image.LANCZOS)
    art = art.filter(ImageFilter.UnsharpMask(radius=2, percent=45, threshold=2))

    img = paper_background((255, 251, 243), (246, 232, 208))
    img = add_grain(img, 4)

    art_x, art_y = (W - art_w) // 2, 236

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rectangle(
        (art_x + 6, art_y + 14, art_x + art_w + 6, art_y + art_h + 14), fill=120)
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img = Image.composite(Image.new("RGB", (W, H), (206, 186, 156)), img, shadow)

    img.paste(art, (art_x, art_y))
    d = ImageDraw.Draw(img)
    d.rectangle((art_x, art_y, art_x + art_w, art_y + art_h), outline=(206, 180, 143), width=3)

    f_label = font(SERIF, 26, 600)
    f_ko = font(KO, 42)
    f_en = font(SERIF, 31)
    f_reflect = font(KO, 35)
    f_reflect_en = font(SERIF, 26)

    draw_tracked(img, 152, [("TODAY\u2019S WORD \u00b7 ", f_label), ("오늘의 말씀", font(KO, 28))],
                 f_label, GOLD, tracking=5)

    y = draw_tracked(img, art_y + art_h + 62, [("ROMANS 6:12 \u00b7 ", f_label), ("로마서 6:12", font(KO, 28))],
                     f_label, GOLD, tracking=4)
    y = draw_block(img, y + 14,
                   "그러므로 너희는 죄로 너희 죽을 몸에\n"
                   "왕노릇하지 못하게 하여 몸의 사욕을 순종치 말고",
                   f_ko, INK, 1000, 1.5)
    y = draw_block(img, y + 18,
                   "Therefore don’t let sin reign in your mortal body,\n"
                   "that you should obey it in its lusts.",
                   f_en, MUTED, 980, 1.4)

    rule(img, int(y) + 26, 150)
    y = draw_block(img, int(y) + 70,
                   "죄는 내 몸의 운전대를 잡으려 합니다.\n"
                   "아침에 손이 가는 화면, 한 번 더 보는 시선, 작은 타협.\n"
                   "그 운전대를 오늘 예수님께 드려 보세요.",
                   f_reflect, (138, 116, 88), 940, 1.46)
    draw_block(img, y + 10,
               "Sin keeps reaching for the wheel of your body.\nHand it to Jesus today — one small choice at a time.",
               f_reflect_en, (150, 128, 100), 920, 1.42)

    d.rectangle((40, 40, W - 40, H - 40), outline=(214, 190, 154), width=2)
    brand_footer(img)
    corner_mark(img)
    return img


def save(img, name):
    path = os.path.join(OUT, name)
    img.save(path, "JPEG", quality=84, optimize=True, progressive=True)
    thumb = img.resize((405, 720), Image.LANCZOS)
    thumb.save(os.path.join(THUMBS, os.path.splitext(name)[0] + ".jpg"), "JPEG",
               quality=80, optimize=True, progressive=True)
    print(name, os.path.getsize(path) // 1024, "KB")


def main():
    os.makedirs(THUMBS, exist_ok=True)
    for build, name in (
        (build_lamp, "lamp-to-my-feet.jpg"),
        (build_toon, "walk-together.jpg"),
        (build_lantern, "lantern-waiting.jpg"),
        (build_strength, "new-strength.jpg"),
        (build_grace_step, "grace-step.jpg"),
        (build_reign_in_life, "reign-in-life.jpg"),
        (build_grace_gift, "grace-gift.jpg"),
        (build_overflowing_grace, "overflowing-grace.jpg"),
        (build_died_to_sin, "died-to-sin.jpg"),
        (build_newness_of_life, "newness-of-life.jpg"),
        (build_alive_to_god, "alive-to-god.jpg"),
        (build_nothing_can_separate, "nothing-can-separate.jpg"),
        (build_faithful_steward, "faithful-steward.jpg"),
    ):
        save(build(), name)


if __name__ == "__main__":
    main()
