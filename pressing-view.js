const WIN_BACK_SECONDS = 5;
const FEW_LOSSES = 10;

function findLosses(frames) {
  const losses = [];
  for (let i = 1; i < frames.length; i++) {
    const before = frames[i - 1];
    const now = frames[i];
    const playing = before.inPlay && now.inPlay && before.period === now.period;
    if (playing && before.possession !== now.possession) {
      const team = before.possession;
      losses.push({ start: i, team: team, seconds: secondsToWinBack(frames, i, team) });
    }
  }
  return losses;
}

function timesSoFar(losses, team, frameNumber, framesPerSecond) {
  const wait = Math.ceil(WIN_BACK_SECONDS * framesPerSecond);
  const settled = losses.filter(loss => loss.team === team && loss.start + wait <= frameNumber);
  return settled.map(loss => loss.seconds);
}

function pressingText(times) {
  if (times.length === 0) {
    return "–";
  }
  const score = pressingScore(times);
  if (times.length < FEW_LOSSES) {
    return Math.round(score * times.length / 100) + " of " + times.length;
  }
  return Math.round(score) + "%";
}

function showPressing(losses, frameNumber) {
  for (const team of ["home", "away"]) {
    const times = timesSoFar(losses, team, frameNumber, MATCH.framesPerSecond);
    document.getElementById(team + "-pressing").textContent = pressingText(times);
  }
}
