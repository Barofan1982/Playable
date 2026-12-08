"""Turn an approved reference into indexed artwork for the sorting board."""

import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageOps


COLORS = {
    "ink": "#352124",
    "maroon": "#8A201D",
    "berry": "#BF2728",
    "red": "#E9432B",
    "tangerine": "#F76D30",
    "apricot": "#F4A166",
    "peach": "#F9B895",
    "blush": "#EE936F",
    "skin-light": "#FFD2B4",
    "ivory": "#FFF1DE",
    "white": "#FFFAEF",
    "sand": "#E9CE9E",
    "tan": "#D5AB73",
    "toffee": "#AB682F",
    "gold": "#E1991F",
    "yellow": "#FFD341",
    "forest": "#18513A",
    "pine": "#398950",
    "mint": "#78C383",
    "jade": "#26BD62",
    "olive": "#7E994C",
    "blue": "#2484CA",
    "navy": "#225988",
    "ice": "#B2DDD0",
}

FULL_PALETTE = [name for name in COLORS if name != "ice"]
FACE_PALETTE = [
    "ink", "maroon", "berry", "red", "tangerine", "blush", "peach",
    "skin-light", "ivory", "gold", "yellow", "forest",
    "pine", "jade", "ice",
]

# Coordinates on the supplied square, traced around Sera's visible silhouette.
# The lower right contour follows the foreground character's occlusion.
SERA_SILHOUETTE = (
    (0, 131), (14, 106), (35, 79), (65, 54), (105, 31), (153, 15),
    (208, 6), (259, 5), (307, 8), (352, 20), (380, 22), (409, 24),
    (441, 29), (475, 38), (509, 52), (541, 74), (564, 96), (582, 125),
    (602, 172), (621, 223), (639, 256), (667, 279), (703, 293),
    (731, 301), (752, 312), (763, 329), (766, 350), (756, 332),
    (739, 324), (721, 327), (715, 336), (734, 352), (750, 375),
    (746, 386), (714, 394), (687, 405), (667, 420), (651, 445),
    (641, 469), (637, 490), (614, 503), (604, 530), (590, 557),
    (566, 584), (541, 610), (519, 626), (500, 654), (487, 682),
    (484, 718), (487, 746), (496, 776), (112, 776), (139, 758),
    (151, 739), (119, 735), (99, 723), (78, 730), (59, 739),
    (38, 734), (18, 719), (5, 698), (0, 666),
)

# Pixel edits for details that average out when the crop is reduced to 32 cells.
# Each run is (row, starting column, palette symbols); "." leaves the sample alone.
FACE_DETAILS = [
    (15, 21, "Ji"), (16, 21, "FJi"), (17, 21, "Jib"),
    (18, 12, "iF"), (19, 13, "Jii"), (20, 12, "JJ"),
    (18, 20, "p"), (19, 20, "bp"), (21, 20, "bbbr"),
    (22, 21, "bRbp"),
    (23, 16, "MRRrrii"),
    (24, 18, "briiRb"),
    (25, 19, "sbbp"),
    (24, 6, "...Y...."),
    (25, 6, "...gY.YY"),
    (26, 6, "..YYrYg."),
    (27, 6, "YYgrrY.."),
    (28, 6, "..YrrYYg"),
    (29, 6, "..gYY..."),
]
DETAIL_COLORS = {
    "M": "maroon", "R": "berry", "r": "red", "b": "blush", "i": "ivory",
    "p": "peach", "s": "skin-light",
    "F": "forest", "J": "jade", "Y": "yellow", "g": "gold",
}

def rgb_of(name):
    value = COLORS[name].lstrip("#")
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


def oklab(rgb):
    """Compare colors in a perceptual space rather than raw RGB."""
    srgb = np.asarray(rgb, dtype=np.float64) / 255
    linear = np.where(srgb <= .04045, srgb / 12.92, ((srgb + .055) / 1.055) ** 2.4)
    lms = np.cbrt(linear @ np.array([
        [.4122214708, .5363325363, .0514459929],
        [.2119034982, .6806995451, .1073969566],
        [.0883024619, .2817188376, .6299787005],
    ]).T)
    return lms @ np.array([
        [.2104542553, .7936177850, -.0040720468],
        [1.9779984951, -2.4285922050, .4505937099],
        [.0259040371, .7827717662, -.8086757660],
    ]).T


def sera_crop(source):
    silhouette = Image.new("L", source.size)
    ImageDraw.Draw(silhouette).polygon(SERA_SILHOUETTE, fill=255)
    backdrop = Image.new("RGB", source.size, rgb_of("ice"))
    return Image.composite(source, backdrop, silhouette).crop((0, 0, 768, 768))


def indexed_pixels(source, size, names):
    # Box sampling softens strand, knit, and skin microtexture while retaining
    # the original broad, front-lit forms. No dithering keeps gameplay regions clean.
    sampled = np.asarray(source.resize((size, size), Image.Resampling.BOX))
    swatches = np.array([rgb_of(name) for name in names], dtype=np.uint8)
    delta = oklab(sampled)[:, :, None, :] - oklab(swatches)[None, None, :, :]
    weighted_distance = np.sum((delta * [1.0, 1.22, 1.22]) ** 2, axis=-1)
    return weighted_distance.argmin(axis=-1), swatches


def blend(color, other, weight):
    return tuple(round(a * (1 - weight) + b * weight) for a, b in zip(color, other))


def render_tiles(grid, swatches, scale):
    """Render a finished board using the same indices as the flat artwork."""
    side = scale * len(grid)
    image = Image.new("RGB", (side, side))
    draw = ImageDraw.Draw(image)
    for row, line in enumerate(grid):
        for column, index in enumerate(line):
            color = tuple(map(int, swatches[index]))
            shadow = blend(color, (20, 26, 39), .20)
            shine = blend(color, (255, 250, 239), .23)
            light = blend(color, (255, 250, 239), .10)
            x, y = column * scale, row * scale
            end_x, end_y = x + scale - 1, y + scale - 1
            draw.rectangle((x, y, end_x, end_y), fill=shadow)
            draw.rounded_rectangle((x + 1, y + 1, end_x - 1, end_y - 1),
                                   radius=scale // 5, fill=color)
            cut = max(2, scale // 5)
            draw.polygon([(x + cut, y + 2), (end_x - cut, y + 2),
                          (x + scale // 2, y + scale // 2)], fill=shine)
            draw.polygon([(x + 2, y + cut), (x + scale // 2, y + scale // 2),
                          (x + 2, end_y - cut)], fill=light)
    return image


def export(source, out, name, size, names, include_tiles=False):
    grid, swatches = indexed_pixels(source, size, names)
    if include_tiles:
        for row, column, run in FACE_DETAILS:
            for offset, symbol in enumerate(run):
                if symbol != ".":
                    grid[row, column + offset] = names.index(DETAIL_COLORS[symbol])
    # Compact to contiguous indices so unused palette entries never enter the game.
    active, compact = np.unique(grid, return_inverse=True)
    grid = compact.reshape(grid.shape)
    swatches = swatches[active]
    cells = grid.tolist()
    artwork = Image.fromarray(swatches[grid], mode="RGB")
    artwork.resize((size * 24, size * 24), Image.Resampling.NEAREST).save(
        out / f"{name}.png", optimize=True
    )
    if include_tiles:
        render_tiles(grid, swatches, 20).save(out / f"{name}-tiles.png", optimize=True)
    board = {
        "width": size,
        "height": size,
        "palette": [{"id": i, "name": names[old], "hex": COLORS[names[old]]}
                    for i, old in enumerate(active)],
        "cells": cells,
    }
    board_path = out / f"{name}.json"
    board_path.write_text(json.dumps(board, ensure_ascii=False, separators=(",", ":")) + "\n",
                          encoding="utf-8")
    assert json.loads(board_path.read_text(encoding="utf-8")) == board
    return {"name": name, "size": size, "colors": len(active),
            "count": np.bincount(grid.ravel()).tolist()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Approved square Christmas reference")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parent)
    parser.add_argument("--full-size", type=int, choices=[32, 64], help="Export only the complete picture at this grid size")
    args = parser.parse_args()
    with Image.open(args.source) as opened:
        source = ImageOps.exif_transpose(opened).convert("RGB")
    if source.width != source.height:
        parser.error("The reference must be square.")
    source = source.resize((1024, 1024), Image.Resampling.LANCZOS)
    args.output.mkdir(parents=True, exist_ok=True)
    if args.full_size == 32:
        results = [export(source, args.output, "sera-oli-christmas-32", 32, FULL_PALETTE)]
    else:
        results = [export(source, args.output, "sera-oli-christmas", 64, FULL_PALETTE)]
        if args.full_size is None:
            results.append(export(sera_crop(source), args.output, "sera-christmas", 32,
                                  FACE_PALETTE, include_tiles=True))
    print(json.dumps(results))


if __name__ == "__main__":
    main()
