const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/epf-etf-trackernew"
mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err))

// Routes
app.use("/api/shops", require("./routes/shopRoutes"))
app.use("/api/employees", require("./routes/employeeRoutes"))
app.use("/api/epf-rates", require("./routes/epfRateRoutes"))
app.use("/api/etf-rates", require("./routes/etfRateRoutes"))
app.use("/api/reports", require("./routes/reportRoutes"))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
