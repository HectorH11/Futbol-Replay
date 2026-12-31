const PRESSURE_RANGE = 5;
const CONTROL_RANGE = 3;

function findCarrier(frame, players, ball) {
  if (!frame.inPlay) {
    return null;
  }
  const closest = closestPlayer(playersOnTeam(players, frame.possession), ball);
  if (closest === null || metersBetween(closest[1], closest[2], ball[0], ball[1]) > CONTROL_RANGE) {
    return null;
  }
  return closest;
}

function pressureOn(carrier, players) {
  const team = MATCH.players[carrier[0]].team;
  const otherTeam = team === "home" ? "away" : "home";
  return countPressure(carrier, playersOnTeam(players, otherTeam));
}

function drawPressureZone(ctx, carrier) {
  const circle = arcPoints(carrier[1], carrier[2], PRESSURE_RANGE, 0, 2 * Math.PI);
  fillShape(ctx, circle, "rgba(255, 225, 74, 0.28)");
  ctx.strokeStyle = "#ffe14a";
  ctx.lineWidth = 2.5;
  drawPath(ctx, circle);
}

function opponentsText(count) {
  if (count === 0) {
    return "No opponent close";
  }
  return count === 1 ? "1 opponent close" : count + " opponents close";
}

function showPressure(frame, carrier, players) {
  const name = document.getElementById("carrier");
  const pressing = document.getElementById("pressing");

  if (carrier !== null) {
    const count = pressureOn(carrier, players);
    name.textContent = MATCH.players[carrier[0]].name;
    pressing.textContent = opponentsText(count);
  } else {
    name.textContent = frame.inPlay ? "No one on the ball" : "Ball out of play";
    pressing.textContent = "";
  }
}
