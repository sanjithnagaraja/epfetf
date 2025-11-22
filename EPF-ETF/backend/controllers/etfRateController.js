const ETFRate = require("../models/ETFRate")

exports.getAllRates = async (req, res) => {
  try {
    const rates = await ETFRate.find().sort({ fromDate: -1 })
    res.json(rates)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.createRate = async (req, res) => {
  try {
    const { fromDate, toDate, rate, description } = req.body

    if (!fromDate || rate === undefined) {
      return res.status(400).json({
        message: "fromDate and rate are required",
      })
    }

    const etfRate = new ETFRate({
      fromDate: new Date(fromDate),
      toDate: toDate ? new Date(toDate) : null,
      rate: Number.parseFloat(rate),
      description: description || "",
    })

    const newRate = await etfRate.save()
    res.status(201).json(newRate)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.updateRate = async (req, res) => {
  try {
    const { fromDate, toDate, rate, description } = req.body

    if (!req.params.id) {
      return res.status(400).json({ message: "Rate ID is required" })
    }

    const updateData = {}
    if (fromDate) updateData.fromDate = new Date(fromDate)
    if (toDate) updateData.toDate = new Date(toDate)
    if (rate !== undefined) updateData.rate = Number.parseFloat(rate)
    if (description !== undefined) updateData.description = description

    const etfRate = await ETFRate.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
    if (!etfRate) {
      return res.status(404).json({ message: "Rate not found" })
    }
    res.json(etfRate)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.deleteRate = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Rate ID is required" })
    }

    const etfRate = await ETFRate.findByIdAndDelete(req.params.id)
    if (!etfRate) {
      return res.status(404).json({ message: "Rate not found" })
    }
    res.json({ message: "Rate deleted successfully" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
