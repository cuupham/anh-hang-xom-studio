"""Generate assets/og.png (1200x630) for Anh Hàng Xóm Studio."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
LOGO_PATH = ROOT / "assets" / "logo.png"
OUT_PATH = ROOT / "assets" / "og.png"

W, H = 1200, 630
PAPER = (247, 245, 240, 255)      # #f7f5f0
INK = (23, 26, 38, 255)           # #171a26
MUTED = (85, 90, 105, 255)        # #555a69
COBALT = (36, 86, 200, 255)       # #2456c8
PINK = (232, 67, 107, 255)        # #e8436b
YELLOW = (255, 201, 77, 255)      # #ffc94d

FONT_BOLD_PATH = Path("C:/Windows/Fonts/segoeuib.ttf")
FONT_REG_PATH = Path("C:/Windows/Fonts/segoeui.ttf")

if not FONT_BOLD_PATH.exists() or not FONT_REG_PATH.exists():
    raise FileNotFoundError("Missing Windows Segoe UI fonts (segoeuib.ttf / segoeui.ttf)")


def draw_soft_radial(base: Image.Image, cx: int, cy: int, radius: int, color: tuple[int, int, int], max_alpha: int) -> None:
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    steps = 48
    for i in range(steps, 0, -1):
        t = i / steps
        r = int(radius * t)
        alpha = int(max_alpha * ((1.0 - t) ** 1.8))
        if alpha <= 0:
            continue
        od.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*color, alpha))
    base.alpha_composite(overlay)


def main() -> None:
    img = Image.new("RGBA", (W, H), PAPER)

    # Subtle ambient radial washes matching site.css
    draw_soft_radial(img, int(W * 0.08), int(H * -0.05), 520, (232, 67, 107), 30)
    draw_soft_radial(img, int(W * 0.96), int(H * 0.14), 540, (36, 86, 200), 30)
    draw_soft_radial(img, int(W * 0.52), int(H * 0.92), 460, (255, 201, 77), 28)

    draw = ImageDraw.Draw(img)

    # Top ribbon matching site.css proportions: 42% pink / 16% yellow / 42% cobalt
    ribbon_h = 10
    p_end = int(W * 0.42)
    y_end = int(W * 0.58)
    draw.rectangle((0, 0, p_end, ribbon_h), fill=PINK)
    draw.rectangle((p_end, 0, y_end, ribbon_h), fill=YELLOW)
    draw.rectangle((y_end, 0, W, ribbon_h), fill=COBALT)

    # Left logo
    logo = Image.open(LOGO_PATH).convert("RGBA")
    logo_size = 224
    logo_resized = logo.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    logo_x = 92
    logo_y = (H - logo_size) // 2 + 4
    img.alpha_composite(logo_resized, (logo_x, logo_y))

    # Right text block
    text_x = 364
    max_right = 1120
    title_prefix = "Anh Hàng Xóm "
    title_accent = "Studio"

    title_size = 56
    while title_size >= 40:
        font_title = ImageFont.truetype(str(FONT_BOLD_PATH), title_size)
        b1 = draw.textbbox((0, 0), title_prefix, font=font_title)
        adv1 = draw.textlength(title_prefix, font=font_title)
        b2 = draw.textbbox((0, 0), title_accent, font=font_title)
        total_w = adv1 + (b2[2] - b2[0])
        if text_x + total_w <= max_right:
            break
        title_size -= 2

    font_title = ImageFont.truetype(str(FONT_BOLD_PATH), title_size)
    font_sub = ImageFont.truetype(str(FONT_REG_PATH), 33)
    font_url = ImageFont.truetype(str(FONT_REG_PATH), 22)

    title_y = 204
    draw.text((text_x, title_y), title_prefix, font=font_title, fill=INK)
    prefix_adv = draw.textlength(title_prefix, font=font_title)
    draw.text((text_x + prefix_adv, title_y), title_accent, font=font_title, fill=COBALT)

    sub_y1 = title_y + 84
    sub_y2 = sub_y1 + 48
    draw.text((text_x, sub_y1), "Cần cù trong công việc,", font=font_sub, fill=MUTED)
    draw.text((text_x, sub_y2), "thân thiện trong cách sống.", font=font_sub, fill=COBALT)

    url_y = sub_y2 + 78
    draw.text((text_x, url_y), "cuupham.github.io/anh-hang-xom-studio", font=font_url, fill=MUTED)

    # Verify right bound strictly
    tb = draw.textbbox((text_x + prefix_adv, title_y), title_accent, font=font_title)
    assert tb[2] <= max_right, f"Title right edge {tb[2]} exceeds {max_right}"
    print(f"Generated {OUT_PATH} ({W}x{H}), title_size={title_size}, title_right={tb[2]:.1f}px")

    img.convert("RGB").save(OUT_PATH, format="PNG", optimize=True)


if __name__ == "__main__":
    main()
