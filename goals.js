const GOALS = [
  { frame: 1174, team: "away", scorer: "Coman", minute: 8 },
  { frame: 12333, team: "home", scorer: "Ljubicic", minute: 81 },
  { frame: 13560, team: "away", scorer: "Musiala", minute: 89 }
];

function scoreAt(frameNumber, team) {
  return GOALS.filter(goal => goal.team === team && goal.frame <= frameNumber).length;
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
