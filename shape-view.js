const SHAPE_COLORS = {
  home: { line: "#ffffff", fill: "rgba(255, 255, 255, 0.16)" },
  away: { line: "#15181a", fill: "rgba(21, 24, 26, 0.2)" }
};

function teamLength(players) {
  const xs = players.map(player => player[1]);
  return Math.max(...xs) - Math.min(...xs);
}

function teamWidth(players) {
  const ys = players.map(player => player[2]);
  return Math.max(...ys) - Math.min(...ys);
}

function outfieldPlayers(players, team) {
  return playersOnTeam(players, team).filter(player => !MATCH.players[player[0]].goalkeeper);
}

function showShape(players) {
  for (const team of ["home", "away"]) {
    const outfield = outfieldPlayers(players, team);
    document.getElementById(team + "-spread").textContent = Math.round(teamSpread(outfield)) + " m";
    document.getElementById(team + "-length").textContent = Math.round(teamLength(outfield)) + " m";
    document.getElementById(team + "-width").textContent = Math.round(teamWidth(outfield)) + " m";
  }
}

function drawShape(ctx, players, team) {
  const outfield = outfieldPlayers(players, team);
  const xs = outfield.map(player => player[1]);
  const ys = outfield.map(player => player[2]);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const near = Math.min(...ys);
  const far = Math.max(...ys);
  const box = [[left, near], [right, near], [right, far], [left, far], [left, near]];
  const [centerX, centerY] = teamCenter(outfield);
  const colors = SHAPE_COLORS[team];

  fillShape(ctx, box, colors.fill);
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 3;
  drawPath(ctx, box);
  drawPath(ctx, [[centerX - 1.5, centerY], [centerX + 1.5, centerY]]);
  drawPath(ctx, [[centerX, centerY - 1.5], [centerX, centerY + 1.5]]);
}
