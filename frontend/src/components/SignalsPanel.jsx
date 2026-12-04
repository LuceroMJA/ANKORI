function SignalsPanel({ signals = [] }) {
  if (!signals.length) {
    return <p className="empty-state">No signals detected yet.</p>
  }

  return (
    <div className="data-list">
      {signals.map((signal, index) => (
        <article className="data-item" key={signal.id || signal.ticker || index}>
          <div className="data-item-header">
            <strong>{signal.ticker || signal.company || 'Market Signal'}</strong>
            <span>{signal.type || signal.category || 'Signal'}</span>
          </div>
          <p>{signal.message || signal.summary || signal.description || 'No signal details available.'}</p>
        </article>
      ))}
    </div>
  )
}

export default SignalsPanel