# ANKORI API Specification v0.1

## Company Research API

### Input

```json
{
  "ticker": "NVDA"
}
```

### Output

```json
{
  "company_name": "",
  "executives": [],
  "recent_news": [],
  "risk_factors": [],
  "growth_drivers": []
}
```

---

## Leadership Monitoring API

### Output

```json
{
  "ceo_changes": [],
  "board_changes": [],
  "executive_departures": []
}
```

---

## Trend Detection API

### Output

```json
{
  "social_trends": [],
  "industry_trends": [],
  "emerging_markets": []
}
```

---

## Investment Thesis API

### Output

```json
{
  "bull_case": [],
  "bear_case": [],
  "confidence_score": 0
}
```

---

# Purpose

These APIs define the core intelligence services of ANKORI.

1. Company Research
   - Tracks company development
   - Identifies risks
   - Monitors management activity

2. Leadership Monitoring
   - Tracks executive departures
   - Detects CEO transitions
   - Identifies board changes

3. Trend Detection
   - Monitors social trends
   - Tracks emerging industries
   - Detects market shifts

4. Investment Thesis
   - Generates bull cases
   - Generates bear cases
   - Produces confidence scoring