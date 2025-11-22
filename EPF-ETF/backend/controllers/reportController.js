const Employee = require("../models/Employee")
const Shop = require("../models/Shop")
const EPFRate = require("../models/EPFRate")
const ETFRate = require("../models/ETFRate")

const getRateForDate = async (RateModel, date) => {
  const rate = await RateModel.findOne({
    fromDate: { $lte: date },
    $or: [{ toDate: { $gte: date } }, { toDate: null }],
  }).sort({ fromDate: -1 })
  return rate
}

// const getSalaryForDate = (salaryHistory, date) => {
//   if (!salaryHistory || salaryHistory.length === 0) {
//     return { basic: 0, allowances: 0 }
//   }
//   const salary = salaryHistory.find((s) => new Date(s.effectiveFrom) <= date)
//   return salary || { basic: 0, allowances: 0 }
// }

const getSalaryForDate = (salaryHistory, date) => {
  if (!salaryHistory || salaryHistory.length === 0) {
    return { basic: 0, allowances: 0 }
  }

  // Sort by effectiveFrom ascending
  const sorted = [...salaryHistory].sort(
    (a, b) => new Date(a.effectiveFrom) - new Date(b.effectiveFrom)
  )

  // Find the most recent record before or equal to the date
  let currentSalary = { basic: 0, allowances: 0 }
  for (const s of sorted) {
    if (new Date(s.effectiveFrom) <= date) {
      currentSalary = s
    } else {
      break
    }
  }

  return currentSalary
}


// const getSalaryForDate = (salaryHistory, date) => {
//   if (!salaryHistory || salaryHistory.length === 0) return { basic: 0, allowances: 0 }

//   // Find the salary record that is the most recent before or on the given date
//   const validSalaries = salaryHistory
//     .filter(s => new Date(s.effectiveFrom) <= date)
//     .sort((a, b) => new Date(b.effectiveFrom) - new Date(a.effectiveFrom))

//   return validSalaries[0] || { basic: 0, allowances: 0 }
// }


const round = (num) => Math.round(num * 100) / 100

exports.getShopEPFReport = async (req, res) => {
  try {
    const { shopId, fromDate, toDate } = req.query

    if (!shopId || !fromDate || !toDate) {
      return res.status(400).json({ message: "shopId, fromDate, and toDate are required" })
    }

    const from = new Date(fromDate)
    const to = new Date(toDate)

    const shop = await Shop.findById(shopId)
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" })
    }

    const employees = await Employee.find({ shop: shopId })

    const reportData = {
      shop: shop,
      fromDate: from,
      toDate: to,
      employees: [],
      shopTotals: {
        gross: 0,
        epfEmployee: 0,
        epfEmployer: 0,
        epfTotal: 0,
      },
    }

    for (const emp of employees) {
      const months = []
      let empTotalGross = 0
      let empTotalEPFEmployee = 0
      let empTotalEPFEmployer = 0
      let empTotalEPFTotal = 0

      const currentDate = new Date(from)

      while (currentDate <= to) {
        const epfRate = await getRateForDate(EPFRate, currentDate)
        const salary = getSalaryForDate(emp.salaryHistory, currentDate)
        const gross = salary.basic + salary.allowances

        const epfEmployee = (gross * (epfRate?.employeeContribution || 0)) / 100
        const epfEmployer = (gross * (epfRate?.employerContribution || 0)) / 100
        const epfTotal = epfEmployee + epfEmployer

        months.push({
          month: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`,
          gross: round(gross),
          epfEmployee: round(epfEmployee),
          epfEmployer: round(epfEmployer),
          epfTotal: round(epfTotal),
        })

        empTotalGross += gross
        empTotalEPFEmployee += epfEmployee
        empTotalEPFEmployer += epfEmployer
        empTotalEPFTotal += epfTotal

        currentDate.setMonth(currentDate.getMonth() + 1)
      }

      const empReport = {
        _id: emp._id,
        name: emp.name,
        email:emp.email,
        employeeId: emp.employeeId,
        months: months,
        totals: {
          gross: round(empTotalGross),
          epfEmployee: round(empTotalEPFEmployee),
          epfEmployer: round(empTotalEPFEmployer),
          epfTotal: round(empTotalEPFTotal),
        },
      }

      reportData.employees.push(empReport)
      reportData.shopTotals.gross += empReport.totals.gross
      reportData.shopTotals.epfEmployee += empReport.totals.epfEmployee
      reportData.shopTotals.epfEmployer += empReport.totals.epfEmployer
      reportData.shopTotals.epfTotal += empReport.totals.epfTotal
    }

    reportData.shopTotals.gross = round(reportData.shopTotals.gross)
    reportData.shopTotals.epfEmployee = round(reportData.shopTotals.epfEmployee)
    reportData.shopTotals.epfEmployer = round(reportData.shopTotals.epfEmployer)
    reportData.shopTotals.epfTotal = round(reportData.shopTotals.epfTotal)

    res.json(reportData)
  } catch (err) {
    console.error("EPF Report error:", err)
    res.status(500).json({ message: err.message })
  }
}

exports.getShopETFReport = async (req, res) => {
  try {
    const { shopId, fromDate, toDate } = req.query

    if (!shopId || !fromDate || !toDate) {
      return res.status(400).json({ message: "shopId, fromDate, and toDate are required" })
    }

    const from = new Date(fromDate)
    const to = new Date(toDate)

    const shop = await Shop.findById(shopId)
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" })
    }

    const employees = await Employee.find({ shop: shopId })

    const reportData = {
      shop,
      fromDate: from,
      toDate: to,
      employees: [],
      shopTotals: {
        gross: 0,
        etf: 0,
      },
    }

    for (const emp of employees) {
      const months = []
      let empTotalGross = 0
      let empTotalETF = 0

      const currentDate = new Date(from)

      while (currentDate <= to) {
        const etfRate = await getRateForDate(ETFRate, currentDate)
        const salary = getSalaryForDate(emp.salaryHistory, currentDate)
        
        const gross = salary.basic + salary.allowances
        const etf = (gross * (etfRate?.rate || 0)) / 100

        months.push({
          month: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`,
          gross: round(gross),
          etf: round(etf),
        })

        empTotalGross += gross
        empTotalETF += etf

        currentDate.setMonth(currentDate.getMonth() + 1)
      }

      const empReport = {
        _id: emp._id,
        name: emp.name,
        email: emp.email,
        employeeId: emp.employeeId,
        months,
        totals: {
          gross: round(empTotalGross),
          etf: round(empTotalETF),
        },
      }

      reportData.employees.push(empReport)
      reportData.shopTotals.gross += empReport.totals.gross
      reportData.shopTotals.etf += empReport.totals.etf
    }

    reportData.shopTotals.gross = round(reportData.shopTotals.gross)
    reportData.shopTotals.etf = round(reportData.shopTotals.etf)

    res.json(reportData)

  } catch (err) {
    console.error("ETF Report error:", err)
    res.status(500).json({ message: err.message })
  }
}


exports.getShopReport = async (req, res) => {
  try {
    const { shopId, fromDate, toDate } = req.query
    if (!shopId || !fromDate || !toDate) {
      return res.status(400).json({ message: "shopId, fromDate, and toDate are required" })
    }
    const from = new Date(fromDate)
    const to = new Date(toDate)
    const employees = await Employee.find({ shop: shopId }).populate("shop")
    if (!employees.length) {
      return res.status(404).json({ message: "No employees found for this shop" })
    }
    const reportData = {
      shop: employees[0]?.shop || { name: "Unknown Shop" },
      fromDate: from,
      toDate: to,
      employees: [],
      totals: {
        totalGrossSalary: 0,
        totalEPF: 0,
        totalETF: 0,
        totalDeduction: 0,
        totalNetSalary: 0,
      },
    }
    for (const emp of employees) {
      let totalGrossSalary = 0
      let totalEPFContribution = 0
      let totalETFContribution = 0
      const currentDate = new Date(from)
      while (currentDate <= to) {
        const epfRate = await getRateForDate(EPFRate, currentDate)
        const etfRate = await getRateForDate(ETFRate, currentDate)
        const salary = getSalaryForDate(emp.salaryHistory, currentDate)
        const grossSalary = salary.basic + salary.allowances
        const epfContribution = grossSalary * ((epfRate?.employeeContribution || 0) / 100)
        const etfContribution = grossSalary * ((etfRate?.rate || 0) / 100)
        totalGrossSalary += grossSalary
        totalEPFContribution += epfContribution
        totalETFContribution += etfContribution
        currentDate.setMonth(currentDate.getMonth() + 1)
      }
      const empReport = {
        _id: emp._id,
        name: emp.name,
        email: emp.email,
        joinDate: emp.joinDate,
        grossSalary: totalGrossSalary,
        epfContribution: round(totalEPFContribution),
        etfContribution: round(totalETFContribution),
        totalDeduction: round(totalEPFContribution + totalETFContribution),
        netSalary: round(totalGrossSalary - totalEPFContribution - totalETFContribution),
      }
      reportData.employees.push(empReport)
      reportData.totals.totalGrossSalary += empReport.grossSalary
      reportData.totals.totalEPF += empReport.epfContribution
      reportData.totals.totalETF += empReport.etfContribution
      reportData.totals.totalDeduction += empReport.totalDeduction
      reportData.totals.totalNetSalary += empReport.netSalary
    }
    res.json(reportData)
  } catch (err) {
    console.error("Report error:", err)
    res.status(500).json({ message: err.message })
  }
}

exports.getEmployeeReport = async (req, res) => {
  try {
    const { employeeId, fromDate, toDate } = req.query
    if (!employeeId || !fromDate || !toDate) {
      return res.status(400).json({ message: "employeeId, fromDate, and toDate are required" })
    }
    const employee = await Employee.findById(employeeId).populate("shop")
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" })
    }
    const from = new Date(fromDate)
    const to = new Date(toDate)
    const report = {
      employee: {
        _id: employee._id,
        name: employee.name,
        email: employee.email,
        joinDate: employee.joinDate,
        shop: employee.shop,
      },
      fromDate: from,
      toDate: to,
      months: [],
      totals: {
        totalGrossSalary: 0,
        totalEPFContribution: 0,
        totalETFContribution: 0,
        totalDeduction: 0,
        totalNetSalary: 0,
      },
    }
    const currentDate = new Date(from)
    while (currentDate <= to) {
      const epfRate = await getRateForDate(EPFRate, currentDate)
      const etfRate = await getRateForDate(ETFRate, currentDate)
      const salary = getSalaryForDate(employee.salaryHistory, currentDate)
      const grossSalary = salary.basic + salary.allowances
      const epfContribution = grossSalary * ((epfRate?.employeeContribution || 0) / 100)
      const etfContribution = grossSalary * ((etfRate?.rate || 0) / 100)
      const totalDeduction = epfContribution + etfContribution
      const netSalary = grossSalary - totalDeduction
      report.months.push({
        date: new Date(currentDate),
        month: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`,
        basic: salary.basic,
        allowances: salary.allowances,
        grossSalary,
        epfRate: epfRate?.employeeContribution || 0,
        epfContribution: round(epfContribution),
        etfRate: etfRate?.rate || 0,
        etfContribution: round(etfContribution),
        totalDeduction: round(totalDeduction),
        netSalary: round(netSalary),
      })
      report.totals.totalGrossSalary += grossSalary
      report.totals.totalEPFContribution += epfContribution
      report.totals.totalETFContribution += etfContribution
      report.totals.totalDeduction += totalDeduction
      report.totals.totalNetSalary += netSalary
      currentDate.setMonth(currentDate.getMonth() + 1)
    }
    report.totals.totalGrossSalary = round(report.totals.totalGrossSalary)
    report.totals.totalEPFContribution = round(report.totals.totalEPFContribution)
    report.totals.totalETFContribution = round(report.totals.totalETFContribution)
    report.totals.totalDeduction = round(report.totals.totalDeduction)
    report.totals.totalNetSalary = round(report.totals.totalNetSalary)
    res.json(report)
  } catch (err) {
    console.error("Report error:", err)
    res.status(500).json({ message: err.message })
  }
}
