const DISC_HEIGHT = 3;
const DISC_RADIUS = 1.45;
const SMALLEST_DISC = 0.8;
const BALL_RADIUS = 0.95;

function makeMarker(player) {
  const [who, x, y] = player;
  return {
    who: who,
    x: x,
    y: y,
    discX: cameraX(x, y, DISC_HEIGHT),
    discY: cameraY(y, DISC_HEIGHT),
    radius: ZOOM * DISC_RADIUS / cameraDistance(y, DISC_HEIGHT)
  };
}

function shrinkCrowded(markers) {
  return markers.map(marker => {
    let size = 1;
    for (const other of markers) {
      if (other !== marker) {
        const distance = metersBetween(marker.discX, marker.discY, other.discX, other.discY);
        size = Math.min(size, distance / (marker.radius + other.radius));
      }
    }
    return { ...marker, radius: marker.radius * Math.max(size, SMALLEST_DISC) };
  });
}

function limitShift(marker, start) {
  const shift = metersBetween(start.discX, start.discY, marker.discX, marker.discY);
  const longest = marker.radius;
  if (shift > longest) {
    marker.discX = between(start.discX, marker.discX, longest / shift);
    marker.discY = between(start.discY, marker.discY, longest / shift);
  }
}

function ballOnScreen(ball) {
  const [x, y] = ball;
  const size = ZOOM * BALL_RADIUS / cameraDistance(y, 0);
  return { x: cameraX(x, y, 0), y: cameraY(y, 0) - size * 0.7, size: size };
}

function moveOffBall(marker, spot) {
  const distance = metersBetween(spot.x, spot.y, marker.discX, marker.discY);
  const overlap = marker.radius + spot.size - distance;
  if (overlap > 0) {
    marker.discX += (marker.discX - spot.x) * overlap / (distance + 3);
    marker.discY += (marker.discY - spot.y) * overlap / (distance + 3);
  }
}

function separateMarkers(markers, ball) {
  const spot = ballOnScreen(ball);
  const moved = markers.map(marker => ({ ...marker }));
  for (let round = 0; round < 6; round++) {
    for (let i = 0; i < moved.length; i++) {
      for (let j = i + 1; j < moved.length; j++) {
        const a = moved[i];
        const b = moved[j];
        const distance = metersBetween(a.discX, a.discY, b.discX, b.discY);
        const overlap = a.radius + b.radius + 1 - distance;
        if (overlap > 0) {
          const push = overlap / 2 / (distance + 3);
          const pushX = (b.discX - a.discX) * push;
          const pushY = (b.discY - a.discY) * push;
          a.discX -= pushX;
          a.discY -= pushY;
          b.discX += pushX;
          b.discY += pushY;
        }
      }
    }
    moved.forEach((marker, i) => {
      moveOffBall(marker, spot);
      limitShift(marker, markers[i]);
    });
  }
  return moved;
}

function placeMarkers(players, ball) {
  return separateMarkers(shrinkCrowded(players.map(makeMarker)), ball);
}

function easeMarkers(markers, before, passed) {
  const share = 1 - Math.exp(-passed * 8);
  return markers.map(marker => {
    const old = before.find(other => other.who === marker.who);
    if (old === undefined) {
      return marker;
    }
    const target = makeMarker([marker.who, marker.x, marker.y]);
    const start = makeMarker([old.who, old.x, old.y]);
    const shiftX = between(old.discX - start.discX, marker.discX - target.discX, share);
    const shiftY = between(old.discY - start.discY, marker.discY - target.discY, share);
    return { ...marker, discX: target.discX + shiftX, discY: target.discY + shiftY };
  });
}
