function RisksPanel({ risks = [] }) {
  if (!risks.length) {
    return <p className="empty-state">No risks detected yet.</p>
  }

  return (
    <div className="data-list">
      {risks.map((risk, index) => (
        <article className="data-item" key={risk.id || risk.ticker || index}>
          <div className="data-item-header">
            <strong>{risk.ticker || risk.company || 'Risk Item'}</strong>
            <span>{risk.level || risk.severity || 'Risk'}</span>
          </div>
          <p>{risk.reason || risk.summary || risk.description || 'No risk details available.'}</p>
        </article>
      ))}
    </div>
  )
}

export default RisksPanel