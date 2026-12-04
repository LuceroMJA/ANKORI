const express = require("express");
const {
  getAllNews,
  getNewsByTicker
} = require("../services/newsService");

const router = express.Router();

router.get("/", (req, res) => {
  res.json(getAllNews());
});

router.get("/:ticker", (req, res) => {
  res.json(getNewsByTicker(req.params.ticker));
});

module.exports = router;