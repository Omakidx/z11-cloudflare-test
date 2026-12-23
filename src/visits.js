/** Stands in for a slow, faraway database. Nothing is stored. */
const SAVE_MS = 2500;

export async function saveVisit(path) {
  await new Promise((resolve) => setTimeout(resolve, SAVE_MS));
  return path;
}
