
function toScreenX(x) {
  return (x+52.5) * 10;
} 

function toScreenY(y) {
    return  (34- y) * 10;
}

function drawPlayer(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(toScreenX(x), toScreenY(y), 10, 0, 2 * Math.PI);
  ctx.fill();
}

function drawTeam(ctx, players, color) {
  for (const player of players) {
    drawPlayer(ctx, player[1] , player[2], color );
  }
  
}

function playersOnTeam(players, team){
  const kept = [];
  
  for (const player of players){
      const who = player[0];
    if (MATCH.players[who].team === team){
      kept.push(player);
    }
  }
  return kept;
}

function between(start, end, amount) {
  return start + (end - start) * amount;
}