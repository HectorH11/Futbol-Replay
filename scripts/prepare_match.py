"""Shrinks the raw match into match-data.js, a file small enough for the web page.

Run it from the project folder:  python scripts/prepare_match.py
Run scripts/download_match.py first.
"""

import json
from pathlib import Path

MATCH_ID = 1996435
PROJECT = Path(__file__).parent.parent
RAW_FOLDER = PROJECT / "raw"
OUTPUT = PROJECT / "match-data.js"

RAW_FRAMES_PER_SECOND = 10
KEEP_EVERY = 5  # keep 1 of every 5 frames, so 2 per second


def thin_frames(frames):
    """Return a list with only the frames the web page needs."""
    # TODO (Hector): this is the main part of the script.
    raise NotImplementedError("thin_frames isn't written yet")


def simplify_frame(frame, player_index):
    """Keep only the parts of a frame we use, with positions rounded to 10 cm."""
    ball = frame["ball_data"]
    has_ball = ball["x"] is not None and ball["y"] is not None
    return {
        "period": frame["period"],
        "seconds": clock_to_seconds(frame["timestamp"]),
        "ball": [round(ball["x"], 1), round(ball["y"], 1)] if has_ball else None,
        "owner": player_index.get(frame["possession"]["player_id"]),
        # Each player is [index in the players list, x, y, 1 if seen by the camera or 0 if estimated]
        "players": [
            [player_index[p["player_id"]], round(p["x"], 1), round(p["y"], 1), int(bool(p["is_detected"]))]
            for p in frame["player_data"]
        ],
    }


def clock_to_seconds(clock):
    """Turn "01:02:03.40" into 3723.4"""
    hours, minutes, seconds = clock.split(":")
    return round(int(hours) * 3600 + int(minutes) * 60 + float(seconds), 1)


def read_frames(path):
    """Read the tracking file one frame at a time, so it never has to fit in memory."""
    with open(path, encoding="utf-8") as file:
        for line in file:
            if line.strip():
                yield json.loads(line)


def team_info(details, side):
    team, kit = details[f"{side}_team"], details[f"{side}_team_kit"]
    return {
        "name": team["short_name"],
        "score": details[f"{side}_team_score"],
        "color": kit["jersey_color"],
        "numberColor": kit["number_color"],
    }


def main():
    with open(RAW_FOLDER / f"{MATCH_ID}_match.json", encoding="utf-8") as file:
        details = json.load(file)

    home_id = details["home_team"]["id"]
    players = [
        {"name": p["short_name"], "number": p["number"], "team": "home" if p["team_id"] == home_id else "away"}
        for p in details["players"]
    ]
    player_index = {p["id"]: i for i, p in enumerate(details["players"])}

    frames = thin_frames(read_frames(RAW_FOLDER / f"{MATCH_ID}_tracking_extrapolated.jsonl"))
    match = {
        "home": team_info(details, "home"),
        "away": team_info(details, "away"),
        "pitchLength": details["pitch_length"],
        "pitchWidth": details["pitch_width"],
        "framesPerSecond": RAW_FRAMES_PER_SECOND / KEEP_EVERY,
        "players": players,
        "frames": [simplify_frame(frame, player_index) for frame in frames],
    }

    # Saved as JavaScript instead of JSON, so the page also works when you just double-click index.html
    OUTPUT.write_text("const MATCH = " + json.dumps(match, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Saved {OUTPUT.name}: {len(match['frames'])} frames, {OUTPUT.stat().st_size / 1_000_000:.1f} MB")


if __name__ == "__main__":
    main()
