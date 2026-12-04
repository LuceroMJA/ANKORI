const risks = [
  {
    id: "risk_nvda_1",
    ticker: "NVDA",
    companyName: "NVIDIA Corporation",
    riskScore: 35,
    risks: [
      "High valuation sensitivity",
      "AI chip competition",
      "Supply chain concentration"
    ],
    summary: "NVIDIA has strong momentum, but valuation, competition, and supply chain exposure remain key risks."
  },
  {
    id: "risk_msft_1",
    ticker: "MSFT",
    companyName: "Microsoft Corporation",
    riskScore: 28,
    risks: [
      "Cloud growth pressure",
      "AI monetization uncertainty",
      "Regulatory scrutiny"
    ],
    summary: "Microsoft remains strong, but faces risks from regulation, cloud competition, and uncertainty around AI revenue growth."
  }
];

function getAllRisks() {
  return risks;
}

function getRisksByTicker(ticker) {
  return risks.filter(
    (risk) => risk.ticker.toLowerCase() === ticker.toLowerCase()
  );
}

module.exports = {
  getAllRisks,
  getRisksByTicker
};