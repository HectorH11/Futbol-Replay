const HALF_LENGTH = 52.5;
const HALF_WIDTH = 34;
const SCREEN_WIDTH = 1280;
const SCREEN_HEIGHT = 720;

function tracePath(ctx, points) {
  ctx.beginPath();
  for (const [x, y, height = 0] of points) {
    ctx.lineTo(cameraX(x, y, height), cameraY(y, height));
  }
}

function fillShape(ctx, points, color) {
  tracePath(ctx, points);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawPath(ctx, points) {
  tracePath(ctx, points);
  ctx.stroke();
}

function arcPoints(x, y, radius, startAngle, endAngle) {
  const points = [];
  for (let step = 0; step <= 40; step++) {
    const angle = startAngle + (endAngle - startAngle) * step / 40;
    points.push([x + radius * Math.cos(angle), y + radius * Math.sin(angle)]);
  }
  return points;
}

function drawStand(ctx) {
  const shirts = ["#c22237", "#c22237", "#a81a2f", "#e9e4e0", "#d8cfcf", "#7c2431", "#5b4a55", "#b8878a"];

  fillShape(ctx, [[-120, 41], [120, 41], [120, 90, 44], [-120, 90, 44]], "#3a2f38");

  for (let row = 0; row < 34; row++) {
    const y = 43 + row * 1.35;
    const height = 2 + row * 1.2;
    for (let seat = 0; seat < 175; seat++) {
      const isStairs = seat % 22 === 0;
      const isEmpty = Math.random() < 0.06;
      if (isStairs || isEmpty) {
        continue;
      }
      const x = -92 + seat * 1.05 + Math.random() * 0.5;
      const size = ZOOM * 0.36 / cameraDistance(y, height);
      ctx.globalAlpha = 0.62 + Math.random() * 0.3;
      ctx.fillStyle = shirts[Math.floor(Math.random() * shirts.length)];
      ctx.beginPath();
      ctx.arc(cameraX(x, y, height), cameraY(y, height), size, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawBoards(ctx) {
  for (let i = 0; i < 10; i++) {
    const x = -70 + i * 14;
    const color = i % 2 === 0 ? "#be132d" : "#f4f5f0";
    fillShape(ctx, [[x, 40], [x + 14, 40], [x + 14, 40, 1.6], [x, 40, 1.6]], color);
  }
}

function drawGrass(ctx) {
  const stripe = 5.25;
  for (let i = 0; i < 20; i++) {
    const x = -HALF_LENGTH + i * stripe;
    const color = i % 2 === 0 ? "#6cab44" : "#5f9c3b";
    fillShape(ctx, [[x, -HALF_WIDTH], [x + stripe, -HALF_WIDTH], [x + stripe, HALF_WIDTH], [x, HALF_WIDTH]], color);
  }
  fillShape(ctx, [[-75, 40], [75, 40], [75, 19], [-75, 26]], "rgba(12, 32, 44, 0.42)");
}

function drawEnd(ctx, side) {
  const goalLine = HALF_LENGTH * side;
  const spot = goalLine - 11 * side;
  const angle = Math.acos(5.5 / 9.15);
  const facing = side === 1 ? Math.PI : 0;

  for (const [depth, halfWidth] of [[16.5, 20.16], [5.5, 9.16]]) {
    const front = goalLine - depth * side;
    drawPath(ctx, [[goalLine, -halfWidth], [front, -halfWidth], [front, halfWidth], [goalLine, halfWidth]]);
  }
  drawPath(ctx, arcPoints(spot, 0, 9.15, facing - angle, facing + angle));
  drawPath(ctx, arcPoints(spot, 0, 0.25, 0, 2 * Math.PI));
}

function drawGoal(ctx, side) {
  const goalLine = HALF_LENGTH * side;
  const back = goalLine + 2.4 * side;
  const post = 3.66;
  const crossbar = 2.44;

  ctx.lineWidth = 0.6;
  ctx.globalAlpha = 0.6;
  for (let i = 0; i <= 12; i++) {
    const y = -post + i * post / 6;
    drawPath(ctx, [[goalLine, y, crossbar], [back, y, 1.6], [back, y, 0]]);
  }
  for (let height = 0; height < 1.7; height += 0.4) {
    drawPath(ctx, [[goalLine, -post, height], [back, -post, height], [back, post, height], [goalLine, post, height]]);
  }

  ctx.lineWidth = 3.4;
  ctx.globalAlpha = 1;
  drawPath(ctx, [[goalLine, -post], [goalLine, -post, crossbar], [goalLine, post, crossbar], [goalLine, post]]);
}

function drawLines(ctx) {
  ctx.strokeStyle = "#f7faf2";
  ctx.lineJoin = "round";
  ctx.lineWidth = 2;
  drawPath(ctx, [[-HALF_LENGTH, -HALF_WIDTH], [HALF_LENGTH, -HALF_WIDTH], [HALF_LENGTH, HALF_WIDTH], [-HALF_LENGTH, HALF_WIDTH], [-HALF_LENGTH, -HALF_WIDTH]]);
  drawPath(ctx, [[0, -HALF_WIDTH], [0, HALF_WIDTH]]);
  drawPath(ctx, arcPoints(0, 0, 9.15, 0, 2 * Math.PI));
  drawEnd(ctx, -1);
  drawEnd(ctx, 1);
}

function drawPitch(ctx) {
  ctx.fillStyle = "#2f5a26";
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

  drawStand(ctx);
  drawBoards(ctx);
  drawGrass(ctx);
  drawLines(ctx);
  drawGoal(ctx, -1);
  drawGoal(ctx, 1);
}
