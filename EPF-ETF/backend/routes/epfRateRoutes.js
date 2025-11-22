const express = require("express")
const router = express.Router()
const epfRateController = require("../controllers/epfRateController")

router.get("/", epfRateController.getAllRates)
router.post("/", epfRateController.createRate)
router.put("/:id", epfRateController.updateRate)
router.delete("/:id", epfRateController.deleteRate)

module.exports = router
