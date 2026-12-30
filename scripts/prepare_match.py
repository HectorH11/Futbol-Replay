"""Turns the raw Köln-Bayern files into match-data.js for the web page.

python scripts/prepare_match.py  (after download_match.py)
"""

import json
import math
import xml.etree.ElementTree as ET
from array import array
from pathlib import Path

PROJECT = Path(__file__).parent.parent
RAW_FOLDER = PROJECT / "raw"
OUTPUT = PROJECT / "match-data.js"

RAW_FRAMES_PER_SECOND = 25
KEEP_EVERY = 10  # 25 fps is more than we need, this leaves 2.5

# period, first frame number, match clock at kickoff in seconds
HALVES = {"firstHalf": (1, 10_000, 0), "secondHalf": (2, 100_000, 45 * 60)}


def thin_frames(frames):
    """Keep every 10th frame."""
    kept = []
    for frame in frames:
        if frame["frame"] % KEEP_EVERY == 0:
            kept.append(frame)
    return kept


def read_match_info(path):
    info = ET.parse(path).getroot().find("MatchInformation")
    home_score, away_score = info.find("General").get("Result").split(":")
    match = {}
    players = []
    player_index = {}  # DFL player id -> position in players
    for team in info.find("Teams"):
        side = "home" if team.get("Role") == "home" else "away"
        match[side] = {
            "name": team.get("TeamName"),
            "score": int(home_score if side == "home" else away_score),
            "color": team.get("PlayerShirtMainColor"),
            "numberColor": team.get("PlayerShirtNumberColor"),
        }
        for player in team.find("Players"):
            player_index[player.get("PersonId")] = len(players)
            players.append({
                "name": player.get("Shortname"),
                "number": int(player.get("ShirtNumber")),
                "team": side,
            })
    pitch = info.find("Environment")
    match["pitchLength"] = float(pitch.get("PitchX"))
    match["pitchWidth"] = float(pitch.get("PitchY"))
    match["players"] = players
    return match, player_index


def read_tracks(path, player_index):
    """The XML goes player by player, so collect each one's x and y first.

    Returns the tracks, plus who had the ball in each frame.
    """
    tracks = {half: {} for half in HALVES}
    ball_info = {half: [] for half in HALVES}
    for _, element in ET.iterparse(path):
        if element.tag != "FrameSet":
            continue
        half = element.get("GameSection")
        is_ball = element.get("TeamId") == "BALL"
        who = "ball" if is_ball else player_index.get(element.get("PersonId"))
        if half in HALVES and who is not None:  # skips the referees
            first_frame = HALVES[half][1]
            xs, ys = tracks[half].setdefault(who, (array("f"), array("f")))
            for frame in element:
                place = int(frame.get("N")) - first_frame
                # subs have no position until they come on
                while len(xs) <= place:
                    xs.append(math.nan)
                    ys.append(math.nan)
                    if is_ball:
                        ball_info[half].append((None, False))
                xs[place] = float(frame.get("X"))
                ys[place] = float(frame.get("Y"))
                if is_ball:
                    team = {"1": "home", "2": "away"}.get(frame.get("BallPossession"))
                    ball_info[half][place] = (team, frame.get("BallStatus") == "1")
        element.clear()  # the file is 419 MB, don't keep it all in memory
    return tracks, ball_info


def read_frames(tracks, ball_info):
    """Regroup the tracks by moment instead of by player."""

    def position(who, place):
        xs, ys = tracks[half].get(who, ((), ()))
        if place >= len(xs) or math.isnan(xs[place]):
            return None
        return [round(xs[place], 1), round(ys[place], 1)]  # rounded to 10 cm

    for half, (period, first_frame, clock_start) in HALVES.items():
        on_pitch = sorted(who for who in tracks[half] if who != "ball")
        for place, (possession, in_play) in enumerate(ball_info[half]):
            spots = [(who, position(who, place)) for who in on_pitch]
            yield {
                "frame": first_frame + place,
                "period": period,
                "seconds": round(clock_start + place / RAW_FRAMES_PER_SECOND, 1),
                "ball": position("ball", place),
                "possession": possession,
                "inPlay": in_play,
                # [index in players, x, y]
                "players": [[who, *spot] for who, spot in spots if spot],
            }


def main():
    match, player_index = read_match_info(RAW_FOLDER / "match_info.xml")
    print("Reading the positions. This can take a minute or two ...")
    tracks, ball_info = read_tracks(RAW_FOLDER / "positions.xml", player_index)
    match["framesPerSecond"] = RAW_FRAMES_PER_SECOND / KEEP_EVERY
    match["frames"] = thin_frames(read_frames(tracks, ball_info))

    # a .js file loads when you double-click index.html, a .json file wouldn't
    text = json.dumps(match, separators=(",", ":"))
    OUTPUT.write_text("const MATCH = " + text + ";\n", encoding="utf-8")
    print(f"Saved {OUTPUT.name}: {len(match['frames'])} frames, {OUTPUT.stat().st_size / 1_000_000:.1f} MB")


if __name__ == "__main__":
    main()
