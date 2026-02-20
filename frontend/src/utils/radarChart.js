export const radarPath = (vals) => {
  const cx = 70, cy = 70, r = 55;
  const n = vals.length;
  const pts = vals.map((v, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    const rv = (v / 100) * r;
    return [cx + rv * Math.cos(angle), cy + rv * Math.sin(angle)];
  });
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ") + " Z";
};

export const radarAxes = (vals) => {
  const cx = 70, cy = 70, r = 55;
  const labels = ["Emotion", "Action", "Visual", "Story", "Comedy", "Drama"];
  return vals.map((_, i) => {
    const angle = (i / vals.length) * 2 * Math.PI - Math.PI / 2;
    const x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
    const lx = cx + (r + 12) * Math.cos(angle), ly = cy + (r + 12) * Math.sin(angle);
    return { x1: cx, y1: cy, x2: x, y2: y, lx, ly, label: labels[i] };
  });
};
