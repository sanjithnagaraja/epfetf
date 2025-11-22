const { getMonthYearRange } = require("./dateUtils");
const { getEPFRateForDate, getETFRateForDate } = require("./rateUtils");
const { getActiveSalaryForDate } = require("./salaryUtils");
const Employee = require("../models/employeeModel");
const Shop = require("../models/shopModel");

async function calculateReport({ type, id, fromDate, toDate }) {
  const months = getMonthYearRange(fromDate, toDate);

  if (type === "shop") {
    const shop = await Shop.findById(id);
    const employees = await Employee.find({ shop: id });

    const reportData = {
      shop,
      fromDate,
      toDate,
      month: fromDate.getMonth() + 1,
      year: fromDate.getFullYear(),
      employees: [],
      totals: {
        totalGrossSalary: 0,
        totalEPF: 0,
        totalETF: 0,
        totalDeduction: 0,
        totalNetSalary: 0,
      },
    };

    for (const emp of employees) {
      if (emp.leftAt && new Date(emp.leftAt) < fromDate) continue; // skip resigned before range

      let grossSalary = 0,
        epfTotal = 0,
        etfTotal = 0;

      for (const m of months) {
        const salary = getActiveSalaryForDate(emp.salaryHistory, m.start);
        const epfRate = await getEPFRateForDate(m.start);
        const etfRate = await getETFRateForDate(m.start);

        const gross = salary.basic + (salary.allowances || 0);
        const epfEmp = gross * (epfRate?.employeeContribution || 0);
        const epfEmpr = gross * (epfRate?.employerContribution || 0);
        const etfEmpr = gross * (etfRate?.rate || 0);

        grossSalary += gross;
        epfTotal += epfEmp + epfEmpr;
        etfTotal += etfEmpr;
      }

      const totalDeduction = epfTotal;
      const netSalary = grossSalary - (epfTotal / 2); // only employee’s EPF is deducted

      reportData.employees.push({
        name: emp.name,
        grossSalary,
        epfContribution: epfTotal / 2,
        etfContribution: etfTotal,
        totalDeduction,
        netSalary,
      });

      reportData.totals.totalGrossSalary += grossSalary;
      reportData.totals.totalEPF += epfTotal / 2;
      reportData.totals.totalETF += etfTotal;
      reportData.totals.totalDeduction += totalDeduction;
      reportData.totals.totalNetSalary += netSalary;
    }

    return reportData;
  } else {
    // EMPLOYEE REPORT
    const emp = await Employee.findById(id).populate("shop");

    const reportData = {
      employee: emp,
      fromDate,
      toDate,
      months: [],
      totals: {
        totalGross: 0,
        totalEPF: 0,
        totalETF: 0,
      },
    };

    for (const m of months) {
      const salary = getActiveSalaryForDate(emp.salaryHistory, m.start);
      const epfRate = await getEPFRateForDate(m.start);
      const etfRate = await getETFRateForDate(m.start);

      const gross = salary.basic + (salary.allowances || 0);
      const epfEmp = gross * (epfRate?.employeeContribution || 0);
      const etfEmpr = gross * (etfRate?.rate || 0);

      reportData.months.push({
        month: m.month,
        year: m.year,
        grossSalary: gross,
        epfContribution: epfEmp,
        etfContribution: etfEmpr,
        netSalary: gross - epfEmp,
      });

      reportData.totals.totalGross += gross;
      reportData.totals.totalEPF += epfEmp;
      reportData.totals.totalETF += etfEmpr;
    }

    return reportData;
  }
}

module.exports = { calculateReport };
