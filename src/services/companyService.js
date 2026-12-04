const companies = require("../data/mockCompanies");

function getAllCompanies() {
  return companies;
}

function getCompanyByTicker(ticker) {
  return companies.find(
    (company) => company.ticker.toLowerCase() === ticker.toLowerCase()
  );
}

module.exports = {
  getAllCompanies,
  getCompanyByTicker
};