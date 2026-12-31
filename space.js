
function teamAt(players, spot) {

  const closest = closestPlayer(players, spot) ;
    return MATCH.players[closest[0]].team;
}

function spaceShare(players, spots, team) {
  let count = 0;

  for (const spot of spots) {
    if (teamAt(players, spot) === team) {
      count = count + 1;
    }
  }

  return (count / spots.length ) * 100;
}