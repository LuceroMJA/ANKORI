const express = require("express");
const router = express.Router();

const {
  getAllRisks,
  getRisksByTicker
} = require("../services/riskService");

router.get("/", (req, res) => {
  const risks = getAllRisks();

  res.json({
    count: risks.length,
    risks
  });
});

router.get("/:ticker", (req, res) => {
  const risks = getRisksByTicker(req.params.ticker);

  res.json({
    count: risks.length,
    risks
  });
});

module.exports = router;