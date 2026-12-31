
function teamCenter(players) {
  let totalX = 0;
  let totalY = 0;

  for (const player of players) {
    totalX = totalX + player[1];
    totalY = totalY + player[2];
  }

  return [totalX / players.length, totalY / players.length];
}

function teamSpread(players) {
  const center = teamCenter(players);
  let total = 0;

  for (const player of players) {
    const distance = metersBetween(player[1], player[2], center[0], center[1]);
    total = total + distance;

  }

  return total / players.length ;

}
