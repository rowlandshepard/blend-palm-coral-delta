const KEY = "yield-deck-progress-v1";

export type Grade = "unknown" | "learning" | "known";

export type ProgressMap = Record<string, Grade>;

function read(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function write(map: ProgressMap) {
  localStorage.setItem(KEY, JSON.stringify(map));
}

export function getProgress(): ProgressMap {
  return read();
}

export function setGrade(id: string, grade: Grade) {
  const map = read();
  map[id] = grade;
  write(map);
  return map;
}

export function clearProgress() {
  localStorage.removeItem(KEY);
}
