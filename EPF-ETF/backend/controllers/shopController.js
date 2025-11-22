const Shop = require("../models/Shop")

exports.getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find()
    res.json(shops)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.createShop = async (req, res) => {
  const existingShop = await Shop.findOne({ shopId: req.body.shopId })
  if (existingShop) {
    return res.status(400).json({ message: "Shop ID already exists" })
  }

  const shop = new Shop(req.body)
  try {
    const newShop = await shop.save()
    res.status(201).json(newShop)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.updateShop = async (req, res) => {
  if (req.body.shopId) {
    const existingShop = await Shop.findOne({ shopId: req.body.shopId, _id: { $ne: req.params.id } })
    if (existingShop) {
      return res.status(400).json({ message: "Shop ID already exists" })
    }
  }

  try {
    const shop = await Shop.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(shop)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

exports.deleteShop = async (req, res) => {
  try {
    await Shop.findByIdAndDelete(req.params.id)
    res.json({ message: "Shop deleted" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
