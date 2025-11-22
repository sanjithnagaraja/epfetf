const EPFRate = require("../models/epfRateModel");
const ETFRate = require("../models/etfRateModel");

async function getEPFRateForDate(date) {
  return await EPFRate.findOne({
    fromDate: { $lte: date },
    $or: [{ toDate: null }, { toDate: { $gte: date } }],
  }).sort({ fromDate: -1 });
}

async function getETFRateForDate(date) {
  return await ETFRate.findOne({
    fromDate: { $lte: date },
    $or: [{ toDate: null }, { toDate: { $gte: date } }],
  }).sort({ fromDate: -1 });
}

module.exports = { getEPFRateForDate, getETFRateForDate };
