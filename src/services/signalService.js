const { getAllOpportunities } = require("./opportunityService");
const { getAllRisks } = require("./riskService");

function buildSignals() {
  const opportunities = getAllOpportunities();
  const risks = getAllRisks();

  return opportunities.map((opportunity) => {
    const matchingRisk = risks.find(
      (risk) => risk.ticker === opportunity.ticker
    );

    const riskScore = matchingRisk ? matchingRisk.riskScore : 50;
    const confidence = Math.max(
      0,
      opportunity.opportunityScore - Math.floor(riskScore / 2)
    );

    return {
      ticker: opportunity.ticker,
      companyName: opportunity.companyName,
      signal: confidence >= 75 ? "WATCHLIST_BUY" : "WATCHLIST_REVIEW",
      confidence,
      reasoning: [
        `Opportunity score: ${opportunity.opportunityScore}`,
        `Risk score: ${riskScore}`,
        `Catalyst: ${opportunity.catalyst}`
      ]
    };
  });
}

function getAllSignals() {
  return buildSignals();
}

function getSignalsByTicker(ticker) {
  return buildSignals().filter(
    (signal) => signal.ticker.toLowerCase() === ticker.toLowerCase()
  );
}

module.exports = {
  getAllSignals,
  getSignalsByTicker
};