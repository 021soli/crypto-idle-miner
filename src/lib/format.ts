export function formatOre(value: number): string {
  if (value < 1000) return value.toFixed(value < 10 ? 2 : 1);

  const units = ["K", "M", "B", "T", "Q"];
  let unitIndex = -1;
  let scaled = value;
  while (scaled >= 1000 && unitIndex < units.length - 1) {
    scaled /= 1000;
    unitIndex += 1;
  }
  return `${scaled.toFixed(2)}${units[unitIndex]}`;
}
