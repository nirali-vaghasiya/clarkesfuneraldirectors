// src/lib/monthLayout.ts
// Lays out one week of the month grid: multi-day events become bars that cross day cells.
import type { EventSummary } from "@/types/events";

export const VISIBLE_LANES = 3;

export type Segment = {
  event: EventSummary;
  startCol: number;
  endCol: number;
  lane: number;
  // False when the event began in an earlier week or goes on into the next one
  isStart: boolean;
  isEnd: boolean;
};

export type WeekLayout = { segments: Segment[]; hidden: number[]; laneCount: number };

export function layoutWeek(week: string[], events: EventSummary[]): WeekLayout {
  const first = week[0];
  const last = week[6];

  const inWeek = events
    .filter((e) => e.start.slice(0, 10) <= last && e.end.slice(0, 10) >= first)
    // Earlier first, and longer first, so long bars sit on top
    .sort((a, b) => a.start.localeCompare(b.start) || b.end.localeCompare(a.end));

  const laneEnds: number[] = [];
  const all = inWeek.map((event) => {
    const start = event.start.slice(0, 10);
    const end = event.end.slice(0, 10);
    const startCol = start < first ? 0 : week.indexOf(start);
    const endCol = end > last ? 6 : week.indexOf(end);

    let lane = laneEnds.findIndex((laneEnd) => laneEnd < startCol);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = endCol;

    return { event, startCol, endCol, lane, isStart: start >= first, isEnd: end <= last };
  });

  const hidden = Array<number>(7).fill(0);
  for (const seg of all) {
    if (seg.lane < VISIBLE_LANES) continue;
    for (let c = seg.startCol; c <= seg.endCol; c++) hidden[c]++;
  }

  const shown = all.filter((seg) => seg.lane < VISIBLE_LANES);
  const lanes = shown.reduce((max, seg) => Math.max(max, seg.lane + 1), 0);
  return { segments: shown, hidden, laneCount: lanes + (hidden.some(Boolean) ? 1 : 0) };
}
