export function generateArray(size = 50) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 300) + 20
  );
}