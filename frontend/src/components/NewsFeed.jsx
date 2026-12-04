function NewsFeed({ news }) {
  if (!news.length) {
    return <p>No news available.</p>
  }

  return (
    <div className="news-feed">
      {news.map((item, index) => (
        <article
          className="company-card"
          key={item.id || index}
        >
          <h3>{item.title || item.headline || "Untitled Story"}</h3>

          {item.source && (
            <p><strong>Source:</strong> {item.source}</p>
          )}

          {item.publishedAt && (
            <p><strong>Published:</strong> {item.publishedAt}</p>
          )}
        </article>
      ))}
    </div>
  )
}

export default NewsFeed