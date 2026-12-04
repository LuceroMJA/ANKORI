const express = require("express");
const router = express.Router();

const {
  getDashboardData
} = require("../services/dashboardService");

router.get("/", (req, res) => {
  const dashboard = getDashboardData();

  res.json(dashboard);
});

module.exports = router;