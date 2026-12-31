const KITS = {
  home: { face: "#f9f9f5", edge: "#8f8580", ring: "#be132d", number: "#b00f28", pole: "#f9f9f5" },
  away: { face: "#2b2f31", edge: "#000000", ring: "#e0323f", number: "#ffffff", pole: "#15181a" }
};

const BALL_COLORS = ["#d8232f", "#1f5fc4", "#f28c1c", "#2b9a4a", "#f5c518"];

function fillCircle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function drawFoot(ctx, marker) {
  fillShape(ctx, arcPoints(marker.x + 0.5, marker.y - 0.35, 1, 0, 2 * Math.PI), "rgba(14, 38, 16, 0.45)");
}

function drawFigure(ctx, marker, hasBall) {
  const { number, team } = MATCH.players[marker.who];
  const { discX, discY, radius } = marker;
  const kit = KITS[team];
  const footX = cameraX(marker.x, marker.y, 0);
  const footY = cameraY(marker.y, 0);

  ctx.strokeStyle = kit.pole;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(footX, footY);
  ctx.lineTo(discX, discY);
  ctx.stroke();
  fillCircle(ctx, footX, footY, 2.6, kit.pole);

  fillCircle(ctx, discX, discY, radius + (hasBall ? 5 : 1.6), hasBall ? "#ffe14a" : "rgba(14, 38, 16, 0.7)");
  fillCircle(ctx, discX, discY, radius, kit.edge);
  fillCircle(ctx, discX, discY - radius * 0.06, radius * 0.95, kit.face);

  ctx.strokeStyle = kit.ring;
  ctx.lineWidth = radius * 0.14;
  ctx.beginPath();
  ctx.arc(discX, discY, radius * 0.84, 0, 2 * Math.PI);
  ctx.stroke();

  ctx.font = "800 " + radius * 1.12 + "px 'Sofia Sans Condensed', 'Arial Narrow', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = kit.number;
  ctx.fillText(number, discX, discY + radius * 0.06);
}

function drawBall(ctx, x, y) {
  const { x: screenX, y: screenY, size } = ballOnScreen([x, y]);

  ctx.fillStyle = "rgba(14, 38, 16, 0.55)";
  ctx.beginPath();
  ctx.ellipse(screenX + size * 0.4, screenY + size * 0.85, size * 1.1, size * 0.5, 0, 0, 2 * Math.PI);
  ctx.fill();

  fillCircle(ctx, screenX, screenY, size + 1.8, "#15181a");
  ctx.save();
  ctx.beginPath();
  ctx.arc(screenX, screenY, size, 0, 2 * Math.PI);
  ctx.clip();
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.translate(screenX, screenY);
  ctx.rotate((x - y) * 0.6);
  drawPentagon(ctx, 0, 0, size * 0.4, "#15181a");
  BALL_COLORS.forEach((color, i) => {
    const angle = i * 2 * Math.PI / 5 - Math.PI / 2;
    drawPentagon(ctx, Math.cos(angle) * size * 0.95, Math.sin(angle) * size * 0.95, size * 0.4, color);
  });
  ctx.restore();
}

function drawPentagon(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = i * 2 * Math.PI / 5 - Math.PI / 2;
    ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size);
  }
  ctx.fill();
}

function drawEveryone(ctx, markers, ball, carrier) {
  for (const marker of markers) {
    drawFoot(ctx, marker);
  }
  const farToNear = [...markers].sort((a, b) => b.y - a.y);
  for (const marker of farToNear) {
    drawFigure(ctx, marker, carrier !== null && carrier[0] === marker.who);
  }
  drawBall(ctx, ball[0], ball[1]);
}
