const { getAllSignals } = require("./signalService");

const holdings = [
  {
    id: "holding_nvda_1",
    ticker: "NVDA",
    companyName: "NVIDIA Corporation",
    shares: 10,
    averageCost: 120
  },
  {
    id: "holding_msft_1",
    ticker: "MSFT",
    companyName: "Microsoft Corporation",
    shares: 5,
    averageCost: 410
  }
];

function getPortfolio() {
  const signals = getAllSignals();

  return holdings.map((holding) => {
    const matchingSignal = signals.find(
      (signal) => signal.ticker === holding.ticker
    );

    return {
      ...holding,
      signal: matchingSignal ? matchingSignal.signal : "NO_SIGNAL",
      confidence: matchingSignal ? matchingSignal.confidence : 0
    };
  });
}

module.exports = {
  getPortfolio
};
