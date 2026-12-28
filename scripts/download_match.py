"""Downloads one match from SkillCorner's open data into the raw/ folder.

Run it from the project folder:  python scripts/download_match.py
Data: https://github.com/SkillCorner/opendata (MIT license, credit SkillCorner)
"""

from pathlib import Path
from urllib.request import urlopen

MATCH_ID = 1996435  # Sydney FC 4-1 Adelaide United, 1 February 2025
RAW_FOLDER = Path(__file__).parent.parent / "raw"

DETAILS_URL = "https://raw.githubusercontent.com/SkillCorner/opendata/master/data/matches"
# Big files are stored separately by GitHub, so the tracking file has a different address.
TRACKING_URL = "https://media.githubusercontent.com/media/SkillCorner/opendata/master/data/matches"


def download(url, path):
    if path.exists():
        print(f"Already have {path.name}")
        return
    print(f"Downloading {path.name} ...")
    unfinished = path.with_suffix(".part")
    with urlopen(url) as response, open(unfinished, "wb") as file:
        size = int(response.headers.get("Content-Length") or 0)
        done = 0
        while chunk := response.read(1024 * 1024):
            file.write(chunk)
            done += len(chunk)
            if size:
                print(f"  {done / size:.0%}", end="\r")
    unfinished.replace(path)  # only use the real name once the whole file is here
    print(f"  Saved {path.name} ({done / 1_000_000:.1f} MB)")


if __name__ == "__main__":
    RAW_FOLDER.mkdir(exist_ok=True)
    details = f"{MATCH_ID}_match.json"
    tracking = f"{MATCH_ID}_tracking_extrapolated.jsonl"
    download(f"{DETAILS_URL}/{MATCH_ID}/{details}", RAW_FOLDER / details)
    download(f"{TRACKING_URL}/{MATCH_ID}/{tracking}", RAW_FOLDER / tracking)
