import { bestSetPerDay, personalBest } from "../progress";

describe("bestSetPerDay", () => {
  it("keeps the heaviest set of each day, newest day first", () => {
    const result = bestSetPerDay([
      { reps: 10, weight_kg: 60, started_at: "2026-07-14T10:00:00Z" },
      { reps: 5, weight_kg: 80, started_at: "2026-07-14T10:00:00Z" },
      { reps: 8, weight_kg: 70, started_at: "2026-07-16T10:00:00Z" },
    ]);
    expect(result).toEqual([
      { date: "2026-07-16", weightKg: 70, reps: 8 },
      { date: "2026-07-14", weightKg: 80, reps: 5 },
    ]);
  });

  it("uses more reps to break a tie on weight", () => {
    const result = bestSetPerDay([
      { reps: 6, weight_kg: 50, started_at: "2026-07-14T10:00:00Z" },
      { reps: 9, weight_kg: 50, started_at: "2026-07-14T10:00:00Z" },
    ]);
    expect(result[0].reps).toBe(9);
  });

  it("groups by local day, not UTC day", () => {
    // 23:30 UTC on the 14th is 00:30 on the 15th in Dublin summer time.
    const result = bestSetPerDay([
      { reps: 5, weight_kg: 40, started_at: "2026-07-14T23:30:00Z" },
    ]);
    expect(result[0].date).toBe("2026-07-15");
  });
});

describe("personalBest", () => {
  it("returns null with no days and the top set otherwise", () => {
    expect(personalBest([])).toBeNull();
    expect(
      personalBest([
        { date: "2026-07-16", weightKg: 70, reps: 8 },
        { date: "2026-07-14", weightKg: 80, reps: 5 },
      ]),
    ).toEqual({ date: "2026-07-14", weightKg: 80, reps: 5 });
  });
});
