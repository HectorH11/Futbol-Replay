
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