function OpportunityList({ opportunities = [] }) {
  if (!opportunities.length) {
    return <p className="empty-state">No opportunities found yet.</p>
  }

  return (
    <div className="data-list">
      {opportunities.map((opportunity, index) => (
        <article className="data-item" key={opportunity.id || opportunity.ticker || index}>
          <div className="data-item-header">
            <strong>{opportunity.ticker || opportunity.company || 'Unknown'}</strong>
            <span>{opportunity.score ? `Score: ${opportunity.score}` : 'Opportunity'}</span>
          </div>
          <p>{opportunity.reason || opportunity.summary || opportunity.description || 'No details available.'}</p>
        </article>
      ))}
    </div>
  )
}

export default OpportunityList