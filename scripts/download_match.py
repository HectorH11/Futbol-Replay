"""Gets the Köln 1-2 Bayern match (27 May 2023) and puts it in raw/.

python scripts/download_match.py

Data: Bassek et al. (2025), CC BY 4.0, https://doi.org/10.6084/m9.figshare.28196177
Downloaded from PySport's copy on Hugging Face.
"""

from pathlib import Path
from urllib.request import urlopen

RAW_FOLDER = Path(__file__).parent.parent / "raw"
BASE_URL = "https://huggingface.co/datasets/pysport/idsse-data/resolve/main"

# J03WMX is the id of the Köln-Bayern match
FILES = {
    "match_info.xml": "DFL_02_01_matchinformation_DFL-COM-000001_DFL-MAT-J03WMX.xml",
    "positions.xml": "DFL_04_03_positions_raw_observed_DFL-COM-000001_DFL-MAT-J03WMX.xml",
}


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
    if size and done != size:
        raise SystemExit("The download was cut off. Run the script again.")
    unfinished.replace(path)  # a half-finished download never gets called .xml
    print(f"  Saved {path.name} ({done / 1_000_000:.1f} MB)")


if __name__ == "__main__":
    RAW_FOLDER.mkdir(exist_ok=True)
    for short_name, long_name in FILES.items():
        download(f"{BASE_URL}/{long_name}", RAW_FOLDER / short_name)
