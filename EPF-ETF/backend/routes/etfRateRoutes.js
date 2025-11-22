const express = require("express")
const router = express.Router()
const etfRateController = require("../controllers/etfRateController")

router.get("/", etfRateController.getAllRates)
router.post("/", etfRateController.createRate)
router.put("/:id", etfRateController.updateRate)
router.delete("/:id", etfRateController.deleteRate)

module.exports = router
