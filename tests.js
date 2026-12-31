const MATCH = { players: [{ team: "home" }, { team: "away" }, { team: "home" }] };
const results = [];

function check(name, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  const problem = ". Expected " + JSON.stringify(expected) + " but got " + JSON.stringify(actual);
  results.push({ passed: passed, text: passed ? "Pass: " + name : "Fail: " + name + problem });
}

function summary() {
  const failed = results.filter(result => !result.passed).length;
  if (failed === 0) {
    return "All " + results.length + " tests passed";
  }
  return failed + " of " + results.length + " tests failed";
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

function makeFrame(seconds, possession, inPlay = true, period = 1) {
  return { seconds: seconds, possession: possession, inPlay: inPlay, period: period };
}

function roundTo1(number) {
  return Math.round(number * 10) / 10;
}

const wonBack = [makeFrame(9.6, "home"), makeFrame(10, "away"), makeFrame(10.4, "away"), makeFrame(10.8, "away"), makeFrame(11.2, "home")];
const ballOut = [makeFrame(10, "away"), makeFrame(10.4, "away", false), makeFrame(10.8, "home")];
const neverWonBack = [makeFrame(10, "away"), makeFrame(10.4, "away")];
check("lost at 10.0 and won back at 11.2 takes 1.2 seconds", roundTo1(secondsToWinBack(wonBack, 1, "home")), 1.2);
check("ball out first counts as not won back", secondsToWinBack(ballOut, 0, "home") === Infinity, true);
check("never won back gives Infinity", secondsToWinBack(neverWonBack, 0, "home") === Infinity, true);
check("2 of 4 balls won back in time is 50", pressingScore([1.2, 8, 4.4, Infinity]), 50);
check("exactly 5 seconds still counts", pressingScore([5, 5.2]), 50);

check("both ball losses are found, each for the right team", findLosses(wonBack).map(loss => [loss.start, loss.team]), [[1, "home"], [4, "away"]]);
const acrossHalfTime = [makeFrame(2828, "home"), makeFrame(2700, "away", true, 2)];
check("half time is not a ball loss", findLosses(acrossHalfTime), []);
const oneLoss = [{ start: 100, team: "home", seconds: 1.2 }];
check("a ball loss waits 5 seconds before it counts", [timesSoFar(oneLoss, "home", 112, 2.5), timesSoFar(oneLoss, "home", 113, 2.5)], [[], [1.2]]);
check("no ball losses yet shows a dash", pressingText([]), "–");
check("few ball losses show a count", pressingText([1.2, 8, 4.4]), "2 of 3");

check("x of -45.5 is in column 1", squareAt(-45.5, -52.5, 5), 1);
check("the center spot is in column 10", squareAt(0, -52.5, 5), 10);
check("the left edge is in column 0", squareAt(-52.5, -52.5, 5), 0);

const oneVisit = countVisits([[-45.5, -30]], emptyGrid());
check("a visit to (-45.5, -30) lands in row 0, column 1", oneVisit[0][1], 1);
check("one visit is counted only once", oneVisit.flat().reduce((total, visits) => total + visits), 1);
check("x picks the column and y picks the row", countVisits([[50, 0]], emptyGrid())[6][20], 1);
check("two visits to one square give 2", countVisits([[-45.5, -30], [-46, -31]], emptyGrid())[0][1], 2);

const places = [{ number: 0, period: 1, x: 10, y: 5 }, { number: 1, period: 1, x: 52.5, y: 0 }, { number: 2, period: 2, x: -20, y: 3 }];
check("a spot on the far edge is left out", spotsSoFar(places, 1, 1), [[10, 5]]);
check("the other half is turned around", spotsSoFar([places[0], places[2]], 2, 2), [[-10, -5], [-20, 3]]);
check("spots after the moment being viewed don't count", spotsSoFar(places, 0, 1), [[10, 5]]);

const corners = [[0, 0], [10, 0], [10, 6], [0, 6]];
check("a player inside the team is not on the outline", teamOutline([[5, 3], ...corners]), corners);
check("the order of the players doesn't matter", teamOutline([corners[2], [4, 2], corners[0], corners[3], corners[1]]), corners);
check("a player on a straight edge adds no corner", teamOutline([...corners, [5, 0]]), corners);

check("a goal is found when playback passes it", goalBetween(1173.9, 1174.02).scorer, "Coman");
check("the same goal is not found again on the next step", goalBetween(1174.02, 1174.06) === undefined, true);
check("a goal is not missed or repeated when a step lands on it", [goalBetween(1173.9, 1174).scorer, goalBetween(1174, 1174.1) === undefined], ["Coman", true]);

const farBall = [0, 30];
const farApart = [[0, -20, 0], [1, 20, 0]];
const close = [[0, 0, 0], [1, 1.2, 0]];
const discGap = markers => metersBetween(markers[0].discX, markers[0].discY, markers[1].discX, markers[1].discY);
check("markers far apart stay where they are", placeMarkers(farApart, farBall).map(marker => marker.discX), farApart.map(makeMarker).map(marker => marker.discX));
check("close markers move apart", discGap(placeMarkers(close, farBall)) > discGap(close.map(makeMarker)), true);
check("the real positions never change", placeMarkers(close, farBall).map(marker => [marker.x, marker.y]), [[0, 0], [1.2, 0]]);
const discBehindBall = makeMarker([0, 0, 0]);
const ballOnDisc = [0, 4];
const spot = ballOnScreen(ballOnDisc);
const ballGap = marker => metersBetween(marker.discX, marker.discY, spot.x, spot.y);
check("a marker moves off the ball", ballGap(placeMarkers([[0, 0, 0]], ballOnDisc)[0]) > ballGap(discBehindBall), true);

const pushedApart = placeMarkers(close, farBall);
const justBefore = close.map(makeMarker);
const rounded = markers => markers.map(marker => marker.discX.toFixed(6));
check("a jump on the slider shows the new markers right away", rounded(easeMarkers(pushedApart, justBefore, Infinity)), rounded(pushedApart));
check("during playback a marker slides instead of jumping", discGap(easeMarkers(pushedApart, justBefore, 0.016)) < discGap(pushedApart), true);
