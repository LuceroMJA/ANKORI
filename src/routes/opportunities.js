const express = require("express");
const {
  getAllOpportunities,
  getOpportunitiesByTicker
} = require("../services/opportunityService");

const router = express.Router();

router.get("/", (req, res) => {
  const opportunities = getAllOpportunities();

  res.json({
    count: opportunities.length,
    opportunities
  });
});

router.get("/:ticker", (req, res) => {
  const opportunities = getOpportunitiesByTicker(req.params.ticker);

  res.json({
    count: opportunities.length,
    opportunities
  });
});

module.exports = router;
