export const OVERSIZED_TEXT_GALLERY = new Array(420)
  .fill(0)
  .map(
    (_, index) =>
      `Ciudad-${index}-detalles-${Math.round(Math.random() * 99999)}-${Math.pow(
        index + 1,
        3,
      )}`,
  );