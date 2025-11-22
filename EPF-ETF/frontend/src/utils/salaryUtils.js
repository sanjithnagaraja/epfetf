function getActiveSalaryForDate(salaryHistory, date) {
  // Sort salaryHistory by effectiveFrom ascending
  const sorted = salaryHistory.sort((a, b) => new Date(a.effectiveFrom) - new Date(b.effectiveFrom));
  let active = sorted[0];
  for (const s of sorted) {
    if (new Date(s.effectiveFrom) <= date) active = s;
  }
  return active;
}

module.exports = { getActiveSalaryForDate };
