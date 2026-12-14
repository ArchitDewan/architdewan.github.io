const width = 880;
const lines = 31;
const step = 10;

export function contourPaths(px = -1000, py = -1000, energy = 0) {
  return Array.from({ length: lines }, (_, row) => {
    const points = [];
    for (let x = 0; x <= width; x += step) {
      const t = x / width;
      const s = row / (lines - 1);
      const ridge = 30 * Math.sin(t * 6.4 + s * 5.3)
        + 16 * Math.sin(t * 12.5 - s * 3.7)
        + 5 * Math.sin(t * 27 + s * 4);
      const lift = 0.56 + 0.44 * Math.sin(Math.PI * t);
      const y = 34 + s * 215 + ridge * lift + 14 * (t - 0.5);
      const dx = x - px;
      const dy = y - py;
      const d = Math.hypot(dx, dy);
      const weight = Math.exp(-d * d / 9500) * energy;
      const wave = 22 * Math.cos(d / 34) * weight;
      points.push(`${x},${(y + wave).toFixed(1)}`);
    }
    return `M${points.join(' L')}`;
  });
}
