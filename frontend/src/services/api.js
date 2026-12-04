const API_BASE_URL = 'http://localhost:3000'

async function getJson(path) {
  const response = await fetch(`${API_BASE_URL}${path}`)

  if (!response.ok) {
    throw new Error(`ANKORI API request failed: ${path}`)
  }

  return response.json()
}

export async function getDashboardData() {
  const [
    dashboard,
    companies,
    news,
    opportunities,
    signals,
    risks,
    portfolio,
  ] = await Promise.all([
    getJson('/dashboard'),
    getJson('/companies'),
    getJson('/news'),
    getJson('/opportunities'),
    getJson('/signals'),
    getJson('/risks'),
    getJson('/portfolio'),
  ])

  return {
    dashboard,
    companies: Array.isArray(companies) ? companies : companies.companies || [],
    news: Array.isArray(news) ? news : news.news || [],
    opportunities: Array.isArray(opportunities)
      ? opportunities
      : opportunities.opportunities || [],
    signals: Array.isArray(signals) ? signals : signals.signals || [],
    risks: Array.isArray(risks) ? risks : risks.risks || [],
    portfolio,
  }
}