"""Prepare the three playable loops from the MiniMax Music 3 instrumental master."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent
MASTER = ROOT / "minimax-holiday-theme.flac"
SAMPLE_RATE = 44100
# Eight bars of the active phrase. Wrap the pickup onto the tail at the splice.
START = 2.83
LOOP = 14.72
CROSSFADE = 0.12


def render(name, rotation, tempo):
    output_samples = round(LOOP / tempo * SAMPLE_RATE)
    # Rotate by whole phrases. Work on three consecutive loops so the tempo
    # filter has context across both boundaries of the exported middle loop.
    graph = (
        f"[0:a]atrim=start={START}:duration={LOOP + CROSSFADE},asetpts=PTS-STARTPTS,"
        "highpass=f=48,acompressor=threshold=0.12:ratio=2.4:attack=12:release=125,"
        "volume=2,alimiter=limit=0.83:level=0:latency=1,asplit[body][pickup];"
        f"[body]atrim=start={CROSSFADE},asetpts=PTS-STARTPTS[b];"
        f"[pickup]atrim=end={CROSSFADE},asetpts=PTS-STARTPTS[p];"
        f"[b][p]acrossfade=d={CROSSFADE}:c1=qsin:c2=qsin,"
        f"aloop=loop=4:size={round(LOOP*SAMPLE_RATE)},atrim=start={rotation},asetpts=PTS-STARTPTS,"
        f"atempo={tempo},atrim=start_sample={output_samples}:end_sample={2*output_samples},asetpts=PTS-STARTPTS,volume=0.90[out]"
    )
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(MASTER),
                    "-filter_complex",graph,"-map","[out]","-map_metadata","-1",
                    "-ar",str(SAMPLE_RATE),"-ac","2","-c:a","libmp3lame","-b:a","96k",
                    str(ROOT / f"music-{name}.mp3")],check=True)


if __name__ == "__main__":
    render("treasure", 0, 1)
    render("workshop", LOOP / 2, 1)
    render("coast", LOOP / 4, 1.3)
