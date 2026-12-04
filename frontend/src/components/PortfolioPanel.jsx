function PortfolioPanel({ portfolio }) {
  if (!portfolio) {
    return <p className="empty-state">No portfolio data available yet.</p>
  }

  const holdings = portfolio.holdings || portfolio.positions || []

  return (
    <div className="portfolio-panel">
      <div className="portfolio-summary">
        <p><strong>Total Value:</strong> {portfolio.totalValue || portfolio.value || "N/A"}</p>
        <p><strong>Daily Change:</strong> {portfolio.dailyChange || portfolio.change || "N/A"}</p>
        <p><strong>Risk Level:</strong> {portfolio.riskLevel || portfolio.risk || "N/A"}</p>
      </div>

      {!holdings.length ? (
        <p className="empty-state">No holdings added yet.</p>
      ) : (
        <div className="data-list">
          {holdings.map((holding, index) => (
            <article
              className="data-item"
              key={holding.id || holding.ticker || index}
            >
              <div className="data-item-header">
                <strong>{holding.ticker || holding.company || "Holding"}</strong>
                <span>{holding.weight || holding.shares || "Position"}</span>
              </div>
              <p>{holding.notes || holding.summary || "No holding details available."}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default PortfolioPanel