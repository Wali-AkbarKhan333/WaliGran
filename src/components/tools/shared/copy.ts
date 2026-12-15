import type careerTools from "@/messages/en/career-tools.json";

/** Wording every tool uses. Passed from the server, so no i18n code ships. */
export type ToolSharedCopy = (typeof careerTools)["CareerToolDetail"];

export type ExperienceLevel = keyof ToolSharedCopy["levels"];

/** Sends JSON and returns the parsed body, or throws. */
export async function requestTool<Result>(
  url: string,
  body: unknown,
  method: "POST" | "PUT" = "POST"
): Promise<Result> {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Tool request failed with status ${response.status}`);
  }

  return (await response.json()) as Result;
}

/**
 * Removes the full stop that ends a word. The scoring code keeps it as part
 * of the word, so "SQL." in an advert would not match "SQL" in a CV.
 */
export function withoutFullStops(text: string): string {
  return text.replace(/\.+(?=\s|$)/g, "");
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Splits a rounded total across weighted parts so the points always add up. */
export function sharePoints(
  total: number,
  parts: readonly { score: number; weight: number }[]
): number[] {
  const exact = parts.map((part) => (part.score * part.weight) / 100);
  const points = exact.map(Math.floor);
  const byRemainder = exact
    .map((value, index) => ({ index, rest: value - Math.floor(value) }))
    .sort((first, second) => second.rest - first.rest);
  let missing = total - points.reduce((sum, value) => sum + value, 0);

  for (const { index } of byRemainder) {
    if (missing <= 0) {
      break;
    }
    if (points[index] < parts[index].weight) {
      points[index] += 1;
      missing -= 1;
    }
  }

  return points;
}
