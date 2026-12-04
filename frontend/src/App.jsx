import { useEffect, useState } from 'react'
import DashboardCard from './components/DashboardCard'
import Layout from './components/Layout'
import { getDashboardData } from './services/api'
import './App.css'
import MarketOverview from './components/MarketOverview'
import CompanyList from './components/CompanyList'
import NewsFeed from './components/NewsFeed'
import OpportunityList from './components/OpportunityList'
import SignalsPanel from './components/SignalsPanel'
import RisksPanel from './components/RisksPanel'
import PortfolioPanel from './components/PortfolioPanel'

function App() {
  const [dashboard, setDashboard] = useState(null)
  const [companies, setCompanies] = useState([])
  const [news, setNews] = useState([])
  const [opportunities, setOpportunities] = useState([])
  const [signals, setSignals] = useState([])
  const [risks, setRisks] = useState([])
  const [portfolio, setPortfolio] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadMarketData() {
      try {
        const data = await getDashboardData()

        setDashboard(data.dashboard)
        setCompanies(data.companies)
        setNews(data.news)
        setOpportunities(data.opportunities)
        setSignals(data.signals)
        setRisks(data.risks)
        setPortfolio(data.portfolio)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadMarketData()
  }, [])

  if (loading) {
    return <main className="loading-state"><h1>ANKORI</h1><p>Loading dashboard...</p></main>
  }

  if (error) {
    return <main className="loading-state"><h1>ANKORI</h1><p>{error}</p></main>
  }

  return (
    <Layout>
      <DashboardCard id="overview" title="Market Overview" wide>
        <MarketOverview dashboard={dashboard} />
      </DashboardCard>

      <DashboardCard id="companies" title={`Tracked Companies (${companies.length})`}>
        <CompanyList companies={companies} />
      </DashboardCard>

      <DashboardCard id="news" title={`Latest News (${news.length})`}>
        <NewsFeed news={news} />
      </DashboardCard>

      <DashboardCard id="opportunities" title={`Opportunities (${opportunities.length})`}>
        <OpportunityList opportunities={opportunities} />
      </DashboardCard>

      <DashboardCard id="signals" title={`Signals (${signals.length})`}>
        <SignalsPanel signals={signals} />
      </DashboardCard>

      <DashboardCard id="risks" title={`Risks (${risks.length})`}>
        <RisksPanel risks={risks} />
      </DashboardCard>

      <DashboardCard id="portfolio" title="Portfolio" wide>
        <PortfolioPanel portfolio={portfolio} />
      </DashboardCard>
    </Layout>
  )
}

export default App