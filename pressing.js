
function secondsToWinBack(frames, start, team) {
  for (let i = start; i < frames.length; i++) {
    if (!frames[i].inPlay) {
      return Infinity;
    }

    if (frames[i].possession === team) {
    return frames[i].seconds - frames[start].seconds;
    }
  }
  return Infinity;
}

function pressingScore(times) {
  let count = 0;

  for (const time of times) {
    if (time <= 5 ) {
      count = count + 1;

    }
  }

  return (count / times.length) * 100;
}