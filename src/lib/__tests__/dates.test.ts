import { toDateKey, dayRange } from "../dates";

describe("toDateKey", () => {
  it("keeps a just-after-midnight summer workout on the right day", () => {
    // 00:30 Irish summer time = 23:30 UTC the day before (the old bug)
    expect(toDateKey(new Date(2026, 6, 15, 0, 30))).toBe("2026-07-15");
  });
});

describe("dayRange", () => {
  it("starts and ends a summer day in UTC", () => {
    const range = dayRange("2026-07-15");
    expect(range.start).toBe("2026-07-14T23:00:00.000Z");
    expect(range.end).toBe("2026-07-15T22:59:59.999Z");
  });
});
