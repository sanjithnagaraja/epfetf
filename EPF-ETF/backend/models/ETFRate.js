const mongoose = require("mongoose")

const etfRateSchema = new mongoose.Schema({
  fromDate: { type: Date, required: true },
  toDate: { type: Date, default: null },
  rate: { type: Number, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("ETFRate", etfRateSchema)
