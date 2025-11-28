export const HEAVY_COLOR_MIX = new Array(1800)
  .fill(0)
  .map((_, index) => Math.sin(index * 0.17) * Math.cos(index * 0.41) * 999)