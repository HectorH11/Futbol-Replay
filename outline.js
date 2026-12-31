function turn(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function halfOutline(points) {
  const edge = [];
  for (const point of points) {
    while (edge.length >= 2 && turn(edge[edge.length - 2], edge[edge.length - 1], point) <= 0) {
      edge.pop();
    }
    edge.push(point);
  }
  edge.pop();
  return edge;
}

function teamOutline(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const bottom = halfOutline(sorted);
  const top = halfOutline(sorted.reverse());
  return [...bottom, ...top];
}
