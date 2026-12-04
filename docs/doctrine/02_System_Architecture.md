# ANKORI System Architecture

## Overview

ANKORI is built as a modular intelligence platform. Each engine has a single responsibility while sharing a common evidence model.

The architecture is designed so that new intelligence modules can be added without rewriting the existing system.

---

## High-Level Flow

Data Sources
        ↓
Research Pipeline
        ↓
Evidence Repository
        ↓
Reliability Engine
        ↓
Intelligence Engines
        ↓
Dashboard & API

---

## Core Engines

### 1. Research Pipeline

Responsible for collecting and normalizing information from approved data sources.

Inputs include:

- SEC filings
- Earnings reports
- Company press releases
- Financial news
- Patent activity
- Insider transactions
- Leadership changes
- Government contracts

Outputs:

- Structured research objects
- Source metadata
- Evidence records

---

### 2. Evidence Repository

Stores all research in a common structure.

Every research item includes:

- Company
- Ticker
- Theme
- Source
- Timestamp
- Evidence
- Metadata

This repository becomes the single source of truth.

---

### 3. Reliability Engine

Calculates:

- Confidence Score
- Source Quality
- Evidence Strength
- Freshness

The Reliability Engine does **not** predict markets—it measures how trustworthy the available evidence is.

---

### 4. Opportunity Engine

Ranks companies using signals from:

- Reliability Engine
- Catalyst Engine
- Financial metrics
- Market trends
- AI exposure
- Growth indicators

Outputs:

- Opportunity Score
- Opportunity Ranking

---

### 5. Catalyst Engine

Tracks events including:

- Earnings
- Leadership changes
- Partnerships
- Product launches
- Patents
- Government contracts
- Acquisitions
- Regulatory approvals

---

### 6. Risk Engine

Evaluates:

- Debt
- Cash runway
- Share dilution
- Insider selling
- Competitive pressure
- Regulatory risk
- Financial health

Outputs a standardized Risk Score.

---

### 7. Dashboard

Displays explainable intelligence.

Every score shown to the user should be accompanied by:

- Evidence
- Sources
- Confidence
- Timestamp
- Risk context

No opaque "black-box" recommendations.