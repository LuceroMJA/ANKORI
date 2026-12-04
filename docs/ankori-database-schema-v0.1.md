# ANKORI Database Schema v0.1

## Purpose

Define the core data models required for company intelligence, opportunity detection, risk analysis, and research storage.

---

# Companies

## companies

| Field | Type |
|---------|---------|
| id | UUID |
| ticker | String |
| company_name | String |
| sector | String |
| industry | String |
| market_cap | Number |
| headquarters | String |
| description | Text |
| created_at | Timestamp |
| updated_at | Timestamp |

---

# Executives

## executives

| Field | Type |
|---------|---------|
| id | UUID |
| company_id | UUID |
| name | String |
| title | String |
| start_date | Date |
| end_date | Date |
| active | Boolean |

---

# News Events

## news_events

| Field | Type |
|---------|---------|
| id | UUID |
| company_id | UUID |
| title | String |
| source | String |
| url | String |
| publication_date | Timestamp |
| sentiment_score | Number |
| summary | Text |

---

# Risk Scores

## risk_scores

| Field | Type |
|---------|---------|
| id | UUID |
| company_id | UUID |
| overall_risk | Number |
| management_risk | Number |
| financial_risk | Number |
| regulatory_risk | Number |
| generated_at | Timestamp |

---

# Opportunity Scores

## opportunity_scores

| Field | Type |
|---------|---------|
| id | UUID |
| company_id | UUID |
| growth_score | Number |
| momentum_score | Number |
| innovation_score | Number |
| trend_score | Number |
| overall_score | Number |
| generated_at | Timestamp |

---

# Research Reports

## research_reports

| Field | Type |
|---------|---------|
| id | UUID |
| company_id | UUID |
| report_title | String |
| report_content | Text |
| confidence_score | Number |
| generated_at | Timestamp |

---

# Watchlists

## watchlists

| Field | Type |
|---------|---------|
| id | UUID |
| user_id | UUID |
| company_id | UUID |
| created_at | Timestamp |

---

# Future Tables

- Executive Change Events
- Insider Transactions
- Earnings Reports
- Social Trend Signals
- Sector Trend Signals
- Portfolio Holdings
- Alert Notifications

---

## Phase Status

Phase 2 foundation schema.