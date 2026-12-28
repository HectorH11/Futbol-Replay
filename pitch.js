// Draws the soccer pitch. All sizes are in meters, then multiplied by SCALE to get pixels.
const SCALE = 10; // 1 meter = 10 pixels
const PITCH_LENGTH = 105;
const PITCH_WIDTH = 68;

function drawLine(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1 * SCALE, y1 * SCALE);
  ctx.lineTo(x2 * SCALE, y2 * SCALE);
  ctx.stroke();
}

function drawBox(ctx, x, y, width, height) {
  ctx.strokeRect(x * SCALE, y * SCALE, width * SCALE, height * SCALE);
}

function drawArc(ctx, x, y, radius, startAngle, endAngle) {
  ctx.beginPath();
  ctx.arc(x * SCALE, y * SCALE, radius * SCALE, startAngle, endAngle);
  ctx.stroke();
}

function drawSpot(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x * SCALE, y * SCALE, 4, 0, 2 * Math.PI);
  ctx.fill();
}

function drawPitch(ctx) {
  const middleX = PITCH_LENGTH / 2;
  const middleY = PITCH_WIDTH / 2;

  // Grass
  ctx.fillStyle = "green";
  ctx.fillRect(0, 0, PITCH_LENGTH * SCALE, PITCH_WIDTH * SCALE);

  ctx.strokeStyle = "white";
  ctx.fillStyle = "white";
  ctx.lineWidth = 2;

  drawBox(ctx, 0.1, 0.1, PITCH_LENGTH - 0.2, PITCH_WIDTH - 0.2);

  drawLine(ctx, middleX, 0, middleX, PITCH_WIDTH);
  drawArc(ctx, middleX, middleY, 9.15, 0, 2 * Math.PI);
  drawSpot(ctx, middleX, middleY);

  drawBox(ctx, 0, middleY - 20.16, 16.5, 40.32);
  drawBox(ctx, PITCH_LENGTH - 16.5, middleY - 20.16, 16.5, 40.32);

  drawBox(ctx, 0, middleY - 9.16, 5.5, 18.32);
  drawBox(ctx, PITCH_LENGTH - 5.5, middleY - 9.16, 5.5, 18.32);

  drawSpot(ctx, 11, middleY);
  drawSpot(ctx, PITCH_LENGTH - 11, middleY);


  const angle = Math.acos(5.5 / 9.15);
  drawArc(ctx, 11, middleY, 9.15, -angle, angle);
  drawArc(ctx, PITCH_LENGTH - 11, middleY, 9.15, Math.PI - angle, Math.PI + angle);

  const quarter = Math.PI / 2;
  drawArc(ctx, 0, 0, 1, 0, quarter);
  drawArc(ctx, PITCH_LENGTH, 0, 1, quarter, 2 * quarter);
  drawArc(ctx, PITCH_LENGTH, PITCH_WIDTH, 1, 2 * quarter, 3 * quarter);
  drawArc(ctx, 0, PITCH_WIDTH, 1, 3 * quarter, 4 * quarter);
}
