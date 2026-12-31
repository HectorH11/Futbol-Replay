const MATCH = { players: [{ team: "home" }, { team: "away" }, { team: "home" }] };
const results = document.getElementById("results");
let failed = 0;

function check(name, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  const line = document.createElement("li");
  line.className = passed ? "pass" : "fail";
  line.textContent = passed ? "Pass: " + name : "Fail: " + name + ". Expected " + JSON.stringify(expected) + " but got " + JSON.stringify(actual);
  results.append(line);
  if (!passed) {
    failed = failed + 1;
  }
}

check("(10, 5) to (13, 9) is 5 meters", metersBetween(10, 5, 13, 9), 5);
check("the distance is the same in the other direction", metersBetween(13, 9, 10, 5), 5);
check("negative positions work", metersBetween(-3, -4, 0, 0), 5);

const teammates = [[0, 10, 5], [1, 12, 9], [2, 30, -20]];
check("the closest of three players is picked", closestPlayer(teammates, [13, 9]), [1, 12, 9]);
check("no players means no closest player", closestPlayer([], [13, 9]), null);

const carrier = [0, 10, 5];
check("two of three opponents are pressing", countPressure(carrier, [[1, 13, 9], [2, 10, 7], [3, 20, 5]]), 2);
check("exactly 5 meters away counts", countPressure(carrier, [[1, 15, 5]]), 1);
check("just over 5 meters away does not count", countPressure(carrier, [[1, 15.1, 5]]), 0);
check("no opponents nearby gives 0", countPressure(carrier, [[1, 40, 20], [2, -30, 5]]), 0);

const triangle = [[0, 10, 6], [1, 20, 0], [2, 30, -3]];
check("the center of three players is their average spot", teamCenter(triangle), [20, 1]);
check("length is the biggest x minus the smallest", teamLength(triangle), 20);
check("width is the biggest y minus the smallest", teamWidth(triangle), 9);

const cross = [[0, 3, 4], [1, -3, -4], [2, 6, 8], [3, -6, -8]];
check("spread is the average distance from the center", teamSpread(cross), 7.5);
check("one player alone has no spread", teamSpread([[0, 12, 7]]), 0);

const threePlayers = [[0, 3, 4], [1, 0, 2], [2, 6, 8]];
const fourSpots = [[0, 0], [0, 1], [-5, 2], [6, 7]];
check("a spot near the away player belongs to away", teamAt(threePlayers, [0, 0]), "away");
check("a spot near a home player belongs to home", teamAt(threePlayers, [6, 7]), "home");
check("away controls 3 of 4 spots", spaceShare(threePlayers, fourSpots, "away"), 75);
check("home controls 1 of 4 spots", spaceShare(threePlayers, fourSpots, "home"), 25);

document.getElementById("summary").textContent = failed === 0 ? "All " + results.children.length + " tests passed" : failed + " of " + results.children.length + " tests failed";
