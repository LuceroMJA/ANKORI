const { getAllCompanies } = require("./companyService");
const { getAllNews } = require("./newsService");
const { getAllOpportunities } = require("./opportunityService");
const { getAllRisks } = require("./riskService");
const { getAllSignals } = require("./signalService");
const { getPortfolio } = require("./portfolioService");

function getDashboardData() {
  const companies = getAllCompanies();
  const news = getAllNews();
  const opportunities = getAllOpportunities();
  const risks = getAllRisks();
  const signals = getAllSignals();
  const portfolio = getPortfolio();

  return {
    marketSummary: {
      focus: "AI and market catalyst intelligence",
      trackedCompanies: companies.length,
      latestNewsItems: news.length,
      activeOpportunities: opportunities.length,
      activeRisks: risks.length,
      activeSignals: signals.length,
      portfolioHoldings: portfolio.length
    },
    topOpportunities: opportunities,
    latestNews: news,
    trackedCompanies: companies,
    risks,
    signals,
    portfolio
  };
}

module.exports = {
  getDashboardData
};