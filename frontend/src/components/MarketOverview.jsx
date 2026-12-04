function MarketOverview({ dashboard }) {
  if (!dashboard) {
    return <p>No market overview available.</p>
  }

  return (
    <div className="market-overview">
      <h3>Market Summary</h3>

      <div className="data-item">
        <strong>Data Loaded:</strong>{' '}
        {dashboard ? 'Yes' : 'No'}
      </div>

      <div className="data-item">
        <strong>Sections Available:</strong>
        <ul>
          {Object.keys(dashboard).map((key) => (
            <li key={key}>{key}</li>
          ))}
        </ul>
      </div>

      <details>
        <summary>Raw Dashboard Data</summary>
        <pre>{JSON.stringify(dashboard, null, 2)}</pre>
      </details>
    </div>
  )
}

export default MarketOverview