const GOALS = [
  { frame: 1174, team: "away", scorer: "Coman", fullName: "Kingsley Coman", minute: 8 },
  { frame: 12333, team: "home", scorer: "Ljubicic", fullName: "Dejan Ljubicic", minute: 81 },
  { frame: 13560, team: "away", scorer: "Musiala", fullName: "Jamal Musiala", minute: 89 }
];

const GOAL_TEAM_NAMES = { home: "FC Köln", away: "Bayern Munich" };

function scoreAt(frameNumber, team) {
  return GOALS.filter(goal => goal.team === team && goal.frame <= frameNumber).length;
}

function goalBetween(before, now) {
  return GOALS.find(goal => goal.frame > before && goal.frame <= now);
}

function showGoal(goal) {
  const banner = document.getElementById("goal-banner");
  hideGoal();
  document.getElementById("goal-team").textContent = GOAL_TEAM_NAMES[goal.team];
  document.getElementById("goal-scorer").textContent = goal.fullName;
  banner.offsetWidth;
  banner.className = "goal-banner showing " + goal.team;
}

function hideGoal() {
  document.getElementById("goal-banner").className = "goal-banner";
}

function addTimelineMark(timeline, className, frameNumber, lastFrame) {
  const mark = document.createElement("span");
  mark.className = className;
  mark.style.left = frameNumber / lastFrame * 100 + "%";
  timeline.append(mark);
  return mark;
}

function addTimelineMarks(timeline, lastFrame) {
  const secondHalf = MATCH.frames.findIndex(frame => frame.period === 2);
  addTimelineMark(timeline, "half-time", secondHalf, lastFrame);

  for (const goal of GOALS) {
    addTimelineMark(timeline, "goal " + goal.team, goal.frame, lastFrame);
    const label = addTimelineMark(timeline, "goal-label", goal.frame, lastFrame);
    label.textContent = goal.scorer + " " + goal.minute + "'";
  }
}

function arrangeGoalLabels(timeline) {
  let lastRight = -Infinity;
  let raised = false;
  for (const label of timeline.querySelectorAll(".goal-label")) {
    const box = label.getBoundingClientRect();
    raised = box.left < lastRight + 8 && !raised;
    label.classList.toggle("raised", raised);
    lastRight = box.right;
  }
}
