const opportunities = [
  {
    id: "opp_nvda_1",
    ticker: "NVDA",
    companyName: "NVIDIA Corporation",
    catalyst: "AI infrastructure demand",
    summary: "Strong demand for AI chips and infrastructure may continue supporting growth.",
    opportunityScore: 92,
    trend: "positive"
  },
  {
    id: "opp_msft_1",
    ticker: "MSFT",
    companyName: "Microsoft Corporation",
    catalyst: "Enterprise AI adoption",
    summary: "Microsoft may benefit from enterprise adoption of AI tools and cloud AI services.",
    opportunityScore: 88,
    trend: "positive"
  }
];

function getAllOpportunities() {
  return opportunities;
}

function getOpportunitiesByTicker(ticker) {
  return opportunities.filter(
    (opportunity) => opportunity.ticker.toLowerCase() === ticker.toLowerCase()
  );
}

module.exports = {
  getAllOpportunities,
  getOpportunitiesByTicker
};
