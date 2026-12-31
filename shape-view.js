const SHAPE_COLORS = {
  home: { line: "#ffffff", fill: "rgba(255, 255, 255, 0.14)" },
  away: { line: "#e0323f", fill: "rgba(224, 50, 63, 0.14)" }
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

function drawShape(ctx, players, team) {
  const spots = outfieldPlayers(players, team).map(player => [player[1], player[2]]);
  const outline = teamOutline(spots);
  const colors = SHAPE_COLORS[team];

  fillShape(ctx, outline, colors.fill);
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.stroke();
}
