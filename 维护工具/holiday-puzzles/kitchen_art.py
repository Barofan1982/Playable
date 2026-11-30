import math

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def _rgb_and_alpha(image):
    alpha = (image.convert("RGBA").getchannel("A")
             if "A" in image.getbands() or "transparency" in image.info
             else None)
    return image.convert("RGB"), alpha


def _restore_alpha(rgb, alpha):
    if alpha is not None:
        rgb.putalpha(alpha)
    return rgb


def _overlay(base, ink, support):
    opacity = np.asarray(ink.getchannel("A"), dtype=np.float32) / 255
    mask = Image.fromarray(np.rint(255 * opacity * support).astype(np.uint8))
    return Image.composite(ink.convert("RGB"), base, mask)


def _cream_mask(tile):
    a = np.asarray(tile, dtype=np.float32)
    r, g, b = a.transpose(2, 0, 1)
    pale = (r >= 224) & (g >= 217) & (b >= 193)
    warm = (r >= g) & (g >= b) & (r - b >= 5) & (r - b <= 34)
    candidate = pale & warm

    # Match the cream sampled from the perimeter, not pale food interiors.
    rim = np.zeros(candidate.shape, dtype=bool)
    rim[[0, -1], :] = True
    rim[:, [0, -1]] = True
    samples = a[rim & candidate]
    if not len(samples):
        return np.zeros(candidate.shape, dtype=np.float32)
    reference = np.median(samples, axis=0)
    distance = np.max(np.abs(a - reference), axis=2)
    close = candidate & (distance <= 13)
    safe = Image.fromarray(close.astype(np.uint8) * 255)
    safe = np.asarray(safe.filter(ImageFilter.MinFilter(3))) > 0
    return safe * np.clip((13 - distance) / 6, 0, 1)


def kitchen_atlas(image):
    """Retint only the outer cream margins of a fixed 7-by-13 food grid."""
    rgb, alpha = _rgb_and_alpha(image)
    width, height = rgb.size
    palette = np.array([(255, 255, 255), (250, 233, 238), (235, 246, 251)])
    for row in range(13):
        for col in range(7):
            x0, x1 = col * width // 7, (col + 1) * width // 7
            y0, y1 = row * height // 13, (row + 1) * height // 13
            w, h = x1 - x0, y1 - y0
            if min(w, h) < 8:
                continue
            box = (x0, y0, x1, y1)
            tile = rgb.crop(box)
            yy, xx = np.ogrid[:h, :w]
            edge = np.minimum(
                np.minimum(xx, w - 1 - xx) / w,
                np.minimum(yy, h - 1 - yy) / h,
            )
            # Fade to exactly zero before reaching the protected center.
            support = _cream_mask(tile) * np.clip((0.11 - edge) / 0.035, 0, 1)
            a = np.asarray(tile, dtype=np.float32)
            target = palette[(row + col) % len(palette)]
            grain = a.mean(axis=2, keepdims=True) - np.asarray(
                tile.filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32
            ).mean(axis=2, keepdims=True)
            tinted = a + support[..., None] * (target + grain - a)
            tile = Image.fromarray(np.rint(tinted).clip(0, 255).astype(np.uint8))

            s = min(w, h)
            if s >= 48:
                ink = Image.new("RGBA", tile.size)
                d = ImageDraw.Draw(ink)
                x, y = 0.048 * s, 0.048 * s
                d.polygon([(x, y), (x + .024*s, y - .018*s),
                           (x + .061*s, y - .013*s), (x + .037*s, y + .007*s)],
                          fill=(48, 105, 70, 215))
                d.polygon([(x, y), (x - .018*s, y + .020*s),
                           (x - .016*s, y + .049*s), (x + .009*s, y + .027*s)],
                          fill=(65, 123, 78, 215))
                for dx, dy in [(0, 0), (.019, .009), (.004, .020)]:
                    bx, by, r = x + dx*s, y + dy*s, .009*s
                    d.ellipse((bx-r, by-r, bx+r, by+r), fill=(169, 36, 57, 230))
                # A short candy stripe hugs the opposite top edge.
                x, y = w - .118*s, .032*s
                d.line((x, y, x + .083*s, y), fill=(255, 252, 248, 220),
                       width=max(1, round(.018*s)))
                for i in range(4):
                    p = x + (.008 + .019*i)*s
                    d.line((p, y + .007*s, p + .009*s, y - .007*s),
                           fill=(181, 48, 67, 215), width=max(1, round(.007*s)))
                tile = _overlay(tile, ink, support)
            rgb.paste(tile, (x0, y0))
    return _restore_alpha(rgb, alpha)


def festive_trim(image):
    """Lay small fir sprigs and gold bulbs over the upper portrait corners."""
    rgb, alpha = _rgb_and_alpha(image)
    w, h = rgb.size
    band = int(.04 * h)
    span = min(int(.23 * w), 4 * band)
    if h <= w or band < 4 or span < 12:
        return _restore_alpha(rgb, alpha)

    for right in (False, True):
        left = w - span if right else 0
        corner = rgb.crop((left, 0, left + span, band))
        ink = Image.new("RGBA", corner.size)
        d = ImageDraw.Draw(ink)

        def point(x, y):
            return ((span - 1) * (1 - x if right else x), (band - 1) * y)

        for branch in range(3):
            reach = (.93, .73, .52)[branch]
            drop = (.12, .38, .66)[branch]
            d.line((point(0, .08), point(reach, drop)), fill=(69, 78, 42, 195),
                   width=max(1, round(.045 * band)))
            for i in range(1, 21):
                t = i / 22
                x, y = reach * t, .08 + (drop - .08) * t
                length = (1 - .65*t) * (.20 + .035*math.sin(i * 2.4))
                for side, color in ((-1, (41, 91, 59, 190)), (1, (30, 72, 49, 205))):
                    d.line((point(x, y), point(x - .065*(1-t), y + side*length)),
                           fill=color, width=max(1, round(.023 * band)))

        for x, y in ((.18, .64), (.42, .52), (.69, .32)):
            d.line((point(x, y - .16), point(x, y)), fill=(94, 79, 41, 200))
            px, py = point(x, y)
            r = max(1, .064 * band)
            d.ellipse((px-r, py-r, px+r, py+r), fill=(232, 165, 54, 225))
            d.ellipse((px-.54*r, py-.58*r, px+.30*r, py+.24*r),
                      fill=(255, 224, 143, 245))

        # Let existing detail show through and avoid painting over sharp edges.
        a = np.asarray(corner, dtype=np.float32)
        smooth = np.asarray(corner.filter(ImageFilter.GaussianBlur(1)), dtype=np.float32)
        detail = np.max(np.abs(a - smooth), axis=2)
        support = .88 * np.clip((24 - detail) / 18, 0, 1)
        rgb.paste(_overlay(corner, ink, support), (left, 0))
    return _restore_alpha(rgb, alpha)