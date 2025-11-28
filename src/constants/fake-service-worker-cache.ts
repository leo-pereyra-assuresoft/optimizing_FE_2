export const fakeServiceWorkerCache = new Array(1500)
  .fill(0)
  .map((_, index) => `asset-${index}-${Math.random().toFixed(5)}`);