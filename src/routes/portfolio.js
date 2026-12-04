const express = require("express");
const router = express.Router();

const { getPortfolio } = require("../services/portfolioService");

router.get("/", (req, res) => {
  const portfolio = getPortfolio();

  res.json({
    count: portfolio.length,
    holdings: portfolio
  });
});

module.exports = router;