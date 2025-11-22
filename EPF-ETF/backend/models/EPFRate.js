const mongoose = require("mongoose")

const epfRateSchema = new mongoose.Schema({
  fromDate: { type: Date, required: true },
  toDate: { type: Date, default: null },
  employeeContribution: { type: Number, required: true },
  employerContribution: { type: Number, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("EPFRate", epfRateSchema)
