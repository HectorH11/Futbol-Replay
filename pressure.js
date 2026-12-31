
function metersBetween(x1, y1 , x2, y2){
    const a = (x2 - x1) * (x2 - x1);
    const b = (y2 - y1) * (y2 - y1);
    const c = Math.sqrt(a + b );

    return c;

}

function closestPlayer(players, ball) {
  let closest = null;
  let closestDistance = Infinity;

  for (const player of players) {
    const distance = metersBetween(player[1] , player[2], ball[0] , ball[1]);

    if (distance < closestDistance) {
      closest = player;
      closestDistance = distance;
      
    }
  }

  return closest;
}


function countPressure(carrier, opponents) {
  let count = 0 ;

  for (const opponent of opponents) {
    const distance = metersBetween(carrier[1], carrier[2], opponent[1],  opponent[2]);

    if (distance <= 5) {
      count = count + 1;
    }
  }

  return count;

}