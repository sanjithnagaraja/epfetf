const mongoose = require("mongoose")

const shopSchema = new mongoose.Schema({
  shopId: {
    type: String,
    unique: true,
    required: true,
    index: true,
  },
  name: { type: String, required: true },
  location: { type: String, required: true },
  manager: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  registrationDate: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Shop", shopSchema)
