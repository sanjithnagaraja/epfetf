const EPFRate = require("../models/EPFRate")

exports.getAllRates = async (req, res) => {
  try {
    const rates = await EPFRate.find().sort({ fromDate: -1 })
    res.json(rates)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.createRate = async (req, res) => {
  try {
    const { fromDate, toDate, employeeContribution, employerContribution, description } = req.body

    if (!fromDate || employeeContribution === undefined || employerContribution === undefined) {
      return res.status(400).json({
        message: "fromDate, employeeContribution, and employerContribution are required",
      })
    }

    const rate = new EPFRate({
      fromDate: new Date(fromDate),
      toDate: toDate ? new Date(toDate) : null,
      employeeContribution: Number.parseFloat(employeeContribution),
      employerContribution: Number.parseFloat(employerContribution),
      description: description || "",
    })

    const newRate = await rate.save()
    res.status(201).json(newRate)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.updateRate = async (req, res) => {
  try {
    const { fromDate, toDate, employeeContribution, employerContribution, description } = req.body

    if (!req.params.id) {
      return res.status(400).json({ message: "Rate ID is required" })
    }

    const updateData = {}
    if (fromDate) updateData.fromDate = new Date(fromDate)
    if (toDate) updateData.toDate = new Date(toDate)
    if (employeeContribution !== undefined) updateData.employeeContribution = Number.parseFloat(employeeContribution)
    if (employerContribution !== undefined) updateData.employerContribution = Number.parseFloat(employerContribution)
    if (description !== undefined) updateData.description = description

    const rate = await EPFRate.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
    if (!rate) {
      return res.status(404).json({ message: "Rate not found" })
    }
    res.json(rate)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.deleteRate = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Rate ID is required" })
    }

    const rate = await EPFRate.findByIdAndDelete(req.params.id)
    if (!rate) {
      return res.status(404).json({ message: "Rate not found" })
    }
    res.json({ message: "Rate deleted successfully" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
