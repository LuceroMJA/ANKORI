function CompanyList({ companies }) {
  if (!companies.length) {
    return <p>No companies available.</p>
  }

  return (
    <div className="company-list">
      {companies.map((company, index) => (
        <article
          className="company-card"
          key={company.ticker || company.symbol || index}
        >
          <h3>{company.name || "Unknown Company"}</h3>

          <p>
            <strong>Ticker:</strong>{" "}
            {company.ticker || company.symbol || "N/A"}
          </p>

          {company.sector && (
            <p>
              <strong>Sector:</strong> {company.sector}
            </p>
          )}

          {company.marketCap && (
            <p>
              <strong>Market Cap:</strong> {company.marketCap}
            </p>
          )}
        </article>
      ))}
    </div>
  )
}

export default CompanyList