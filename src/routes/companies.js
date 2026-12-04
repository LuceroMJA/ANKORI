const express = require("express");
const {
  getAllCompanies,
  getCompanyByTicker
} = require("../services/companyService");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    count: getAllCompanies().length,
    companies: getAllCompanies()
  });
});

router.get("/:ticker", (req, res) => {
  const company = getCompanyByTicker(req.params.ticker);

  if (!company) {
    return res.status(404).json({
      error: "Company not found"
    });
  }

  res.json(company);
});

module.exports = router;