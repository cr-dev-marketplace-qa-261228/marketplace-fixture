const DAY_MS = 86_400_000;

function parseDay(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new TypeError("Expected a calendar date in YYYY-MM-DD format");
  }
  const day = Date.parse(date);
  if (!Number.isFinite(day) || new Date(day).toISOString().slice(0, 10) !== date) {
    throw new RangeError("Invalid calendar date");
  }
  return day;
}

/** Summarize seven calendar days, starting with the supplied date. */
function weeklyReadingSummary(sessions, startDate) {
  const start = parseDay(startDate);
  const minutesByDay = Array(7).fill(0);

  for (const { date, minutes } of sessions) {
    const offset = (parseDay(date) - start) / DAY_MS;
    if (offset < 0 || offset >= minutesByDay.length) continue;
    if (!Number.isSafeInteger(minutes) || minutes < 0) {
      throw new RangeError("Reading minutes must be a nonnegative integer");
    }
    minutesByDay[offset] += minutes;
  }

  return {
    minutesByDay,
    totalMinutes: minutesByDay.reduce((sum, minutes) => sum + minutes, 0),
    readingDays: minutesByDay.filter(minutes => minutes > 0).length,
  };
}

module.exports = { weeklyReadingSummary };
