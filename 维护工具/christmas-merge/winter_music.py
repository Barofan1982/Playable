"""Encode the acoustic Christmas carol arrangements for the three playable editions."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent
RATE = 44100


def render(edition, tune, tempo=1):
    source = ROOT / f"carol-{tune}.flac"
    args = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    if tempo == 1:
        args += ["-i", str(source)]
    else:
        # Give the time stretcher a full preceding phrase at the loop boundary.
        metadata = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "a:0",
                                            "-show_entries", "stream=duration_ts,time_base,sample_rate",
                                            "-of", "default=nw=1", str(source)], text=True)
        info = dict(line.split("=", 1) for line in metadata.splitlines())
        assert info["time_base"] == f"1/{RATE}" and int(info["sample_rate"]) == RATE
        length = round(int(info["duration_ts"]) / tempo)
        args += ["-stream_loop", "2", "-i", str(source), "-af",
                 f"atempo={tempo},atrim=start_sample={length}:end_sample={2*length},asetpts=PTS-STARTPTS"]
    args += ["-map_metadata", "-1", "-ar", str(RATE), "-ac", "2", "-c:a", "libmp3lame",
             "-b:a", "96k", str(ROOT / f"music-{edition}.mp3")]
    subprocess.run(args, check=True)


if __name__ == "__main__":
    render("treasure", "jingle")
    render("workshop", "deck")
    render("coast", "jingle", 1.3)
