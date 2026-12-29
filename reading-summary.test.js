const { test } = require("node:test");
const assert = require("node:assert/strict");
const { weeklyReadingSummary } = require("./reading-summary.js");

test("combines sessions on the same day and counts only days with reading", () => {
  const sessions = [
    { date: "2026-01-03", minutes: 15 },
    { date: "2026-01-01", minutes: 20 },
    { date: "2026-01-02", minutes: 0 },
    { date: "2026-01-03", minutes: 10 },
  ];

  assert.deepEqual(weeklyReadingSummary(sessions, "2026-01-01"), {
    minutesByDay: [20, 0, 25, 0, 0, 0, 0],
    totalMinutes: 45,
    readingDays: 2,
  });
});

test("includes the seventh day and excludes both neighboring weeks", () => {
  const sessions = [
    { date: "2024-02-25", minutes: 1 },
    { date: "2024-02-29", minutes: 12 },
    { date: "2024-03-03", minutes: 5 },
    { date: "2024-03-04", minutes: 8 },
  ];

  assert.deepEqual(weeklyReadingSummary(sessions, "2024-02-26"), {
    minutesByDay: [0, 0, 0, 12, 0, 0, 5],
    totalMinutes: 17,
    readingDays: 2,
  });
});

test("rejects impossible dates and negative reading times", () => {
  assert.throws(() => weeklyReadingSummary([], "2026-02-29"), RangeError);
  assert.throws(
    () => weeklyReadingSummary([{ date: "2026-01-01", minutes: -1 }], "2026-01-01"),
    RangeError,
  );
});
