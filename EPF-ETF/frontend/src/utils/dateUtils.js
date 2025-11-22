// Generate all months between two dates
function getMonthYearRange(fromDate, toDate) {
  const result = [];
  const current = new Date(fromDate);

  while (current <= toDate) {
    result.push({
      month: current.getMonth() + 1, // 1–12
      year: current.getFullYear(),
      start: new Date(current.getFullYear(), current.getMonth(), 1),
      end: new Date(current.getFullYear(), current.getMonth() + 1, 0),
    });
    current.setMonth(current.getMonth() + 1);
  }
  return result;
}

module.exports = { getMonthYearRange };
