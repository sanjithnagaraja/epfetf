const express = require("express")
const router = express.Router()
const reportController = require("../controllers/reportController")

router.get("/shop-epf", reportController.getShopEPFReport)
router.get("/shop-etf", reportController.getShopETFReport)

router.get("/shop", reportController.getShopReport)
router.get("/employee", reportController.getEmployeeReport)

module.exports = router
