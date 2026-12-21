// Shared helpers for the dashboard statistics cards.
// The backend wraps counts in different keys, so we normalize them here.

export function readStatistic(
  value: unknown,
  keys: string[],
  fallback = "—",
): string {
  if (typeof value === "number" || typeof value === "string") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.length > 0 ? readStatistic(value[0], keys, fallback) : fallback;
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;

    for (const key of keys) {
      if (key in record) {
        return readStatistic(record[key], keys, fallback);
      }
    }
  }

  return fallback;
}

// Adds thousands separators and supplies the reference value when the API has
// no data yet, so the dashboard keeps its intended visual shape.
export function formatStatistic(value: string, fallback: string): string {
  const numericValue = Number(value.replace(/,/g, ""));

  if (value === "—" || !Number.isFinite(numericValue)) {
    return fallback;
  }

  return numericValue.toLocaleString("en-US");
}
