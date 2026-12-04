const express = require("express");
const router = express.Router();

const {
  getAllSignals,
  getSignalsByTicker
} = require("../services/signalService");

router.get("/", (req, res) => {
  const signals = getAllSignals();

  res.json({
    count: signals.length,
    signals
  });
});

router.get("/:ticker", (req, res) => {
  const signals = getSignalsByTicker(req.params.ticker);

  res.json({
    count: signals.length,
    signals
  });
});

module.exports = router;