from math import sin, tau
from random import Random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def _pixels(image):
    rgb = np.asarray(image.convert("RGB"), dtype=np.float32) / 255
    r, g, b = rgb.transpose(2, 0, 1)
    return rgb, 0.2126 * r + 0.7152 * g + 0.0722 * b


def _smooth(lo, hi, x):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def _rgb(pixels):
    return Image.fromarray(np.rint(np.clip(pixels, 0, 1) * 255).astype(np.uint8))


def _keep_alpha(result, source):
    if "A" in source.getbands() or "transparency" in source.info:
        result.putalpha(source.convert("RGBA").getchannel("A"))
    return result


def winter_landscape(image):
    """Snow on green slopes, with small corner sprigs and a top light strand."""
    rgb, lum = _pixels(image)
    w, h = image.size
    r, g, b = rgb.transpose(2, 0, 1)
    y = (np.arange(h, dtype=np.float32)[:, None] + 0.5) / h
    green = _smooth(0.01, 0.11, g - r) * _smooth(-0.025, 0.09, g - b)
    flank = green * _smooth(0.09, 0.28, y) * (1 - _smooth(0.57, 0.86, y))
    lit = _smooth(0.16, 0.68, lum)
    dust = np.random.default_rng(21).random(lum.shape)
    icy = 0.13 + 0.77 * lum + 0.22 * lit
    icy += np.maximum(dust - 0.91, 0) * 0.8 * lit
    snow = icy[..., None] * np.array([0.86, 0.94, 1.04])
    mix = (flank * (0.54 + 0.43 * lit))[..., None]
    base = _rgb(rgb + mix * (snow - rgb)).convert("RGBA")

    s = min(w, h)
    if s < 48:
        return _keep_alpha(base.convert("RGB"), image)

    ink = Image.new("RGBA", image.size)
    glow = Image.new("RGBA", image.size)
    draw, halo = ImageDraw.Draw(ink), ImageDraw.Draw(glow)

    def wire(t):
        return (t * (w - 1), s * (0.012 + 0.014 * sin(tau * t / 2) ** 2))

    draw.line([wire(i / 80) for i in range(81)],
              fill=(45, 46, 38, 170), width=max(1, round(s * 0.0013)))
    count = max(6, round(w / (s * 0.105)))
    for i in range(count):
        x, y0 = wire((i + 0.5) / count)
        y0 += s * 0.005
        radius = max(1, s * 0.0025)
        blur = radius * 3
        halo.ellipse((x - blur, y0 - blur, x + blur, y0 + blur),
                     fill=(255, 170, 65, 84))
        draw.ellipse((x - radius, y0 - radius, x + radius, y0 + radius),
                     fill=(255, 226, 157, 240))

    rng = Random(14)
    for right in (False, True):
        for bottom in (False, True):
            def point(u, v):
                return (w - 1 - u * s if right else u * s,
                        h - 1 - v * s if bottom else v * s)

            for length, rise in ((0.135, 0.048), (0.078, 0.105)):
                draw.line([point(-0.01, 0.005), point(length, rise)],
                          fill=(53, 76, 67, 205), width=max(1, round(s * 0.002)))
                for j in range(2, 16):
                    t = j / 16
                    u, v = t * length, 0.005 + t * (rise - 0.005)
                    for side in (-1, 1):
                        needle = rng.uniform(0.013, 0.028) * (1 - 0.53 * t)
                        tip = point(u + needle * (0.7 - side * 0.65),
                                    v + needle * (0.7 + side * 0.65))
                        draw.line([point(u, v), tip],
                                  fill=(44, rng.randrange(77, 108), 80, 176),
                                  width=max(1, round(s * 0.0012)))
            for u, v in ((0.042, 0.035), (0.050, 0.041), (0.057, 0.032)):
                x, y0 = point(u, v)
                a = max(1, s * 0.0032)
                draw.ellipse((x - a, y0 - a, x + a, y0 + a),
                             fill=(159, 37, 48, 224))

    base = Image.alpha_composite(base, glow.filter(ImageFilter.GaussianBlur(s * 0.004)))
    return _keep_alpha(Image.alpha_composite(base, ink).convert("RGB"), image)


def festive_stone(image, wall=False):
    """Recolor stone without resampling; keep wall shading strictly pointwise."""
    rgb, lum = _pixels(image)
    if wall:
        pine = _smooth(0.26, 0.76, lum)
        depth = 0.08 + 0.65 * lum
        blue = np.array([0.39, 0.66, 0.95])
        green = np.array([0.35, 0.73, 0.65])
        out = depth[..., None] * (blue + pine[..., None] * (green - blue))
    else:
        w, h = image.size
        x = tau * (np.arange(w)[None, :] + 0.5) / w
        y = tau * (np.arange(h)[:, None] + 0.5) / h
        # Integer frequencies make the restrained frost pattern tileable.
        a = np.abs(np.sin(11 * x + 7 * y + 0.32 * np.sin(3 * y)))
        b = np.abs(np.sin(8 * x - 13 * y + 0.28 * np.sin(2 * x)))
        frost = np.maximum(1 - 12 * a, 0) * np.maximum(1 - 2 * b, 0)
        face = 0.57 + 0.40 * lum + 0.12 * _smooth(0.15, 0.7, lum)
        face += 0.033 * frost * (1 - 0.5 * lum)
        out = face[..., None] * np.array([0.978, 0.987, 1.0])
        out += 0.08 * (rgb - lum[..., None])
    return _keep_alpha(_rgb(out), image)