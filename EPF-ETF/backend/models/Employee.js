const mongoose = require("mongoose")

const salaryEntrySchema = new mongoose.Schema({
  basic: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  effectiveFrom: { type: Date, required: true },
})

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  employeeId: { type: String, required: true },
  designation: String,
  shop: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
  email: String,
  phone: String,
  joinDate: { type: Date, required: true },
  salaryHistory: [salaryEntrySchema],
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Employee", employeeSchema)
