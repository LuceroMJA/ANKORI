# ANKORI 2.0 Doctrine — Continuation

**Version:** 2.1 draft · **Updated:** December 4, 2026

**Status:** Proposed design. This document describes intended behavior; it does not certify that the prototype implements it. The current dashboard uses sample data. Live research, evidence validation, and calibrated scoring remain future work.

## 1. Mission and scope

ANKORI is an Emerging AI Opportunities Engine. It helps users discover, understand, and monitor public companies through evidence, catalysts, risk analysis, and explainable research.

Its initial specialization spans AI penny stocks through large-cap leaders: agentic AI, robotics, semiconductors, AI infrastructure, cybersecurity, healthcare AI, edge AI, quantum computing, and energy supporting AI workloads. Broader equities, ETFs, macro conditions, and supply chains provide additional context as coverage develops.

The product should help a user answer: What changed? What supports that conclusion? How does it affect this company? What could undermine the thesis? What remains unknown?

Research quality is the first measure of success. Discovery becomes useful when a user can inspect the reasoning and decide what deserves further investigation. Trading decisions remain with the user. Broker execution and autonomous investing are outside this roadmap.

## 2. Constitutional rules

1. Every material conclusion must point to evidence that supports the specific claim.
2. Every displayed score must identify its meaning, inputs, method version, evidence, uncertainty, and assessment time.
3. Every opportunity must show risk context and material information gaps alongside its supporting case.
4. Missing information stays missing. Use **Unassessed** and a null score when the prerequisites for assessment are absent.
5. A model-generated summary, repeated headline, or high opportunity score cannot establish confidence.
6. Sample data must remain visibly labeled and excluded from live research rankings and alerts.
7. New evidence may change a conclusion. Keep prior versions and explain the change.

These rules govern all engines, dashboards, alerts, and assistant responses.

## 3. Evidence is attached to claims

A company report contains multiple claims. Each claim needs its own evidence trail; a collection of links at the end of a report is insufficient.

Classify statements as **reported fact**, **company assertion**, **analyst inference**, or **scenario**. Keep the classification visible. A company announcement can establish what the company announced; its projected commercial impact requires a separate assessment.

| Record | Required information |
| --- | --- |
| Company | Stable company identifier, ticker and exchange, company name, theme tags, and relevant reporting period |
| Claim | Stable claim identifier, exact statement, statement classification, affected company, and evidence identifiers |
| Source | Publisher, source type, title, canonical link or document identifier, original source or shared origin, and known conflicts or commercial interests |
| Evidence | Supporting passage or precise document location, associated claim, whether it supports or contradicts the claim, and extraction method |
| Dates | Event date, publication date, retrieval time, and assessment time, each stored separately; unknown dates remain unknown |
| Assessment | Research status, reviewer identity or process, evidence summary, unresolved contradictions, material gaps, confidence assessment, and method version |
| Context | Catalyst, risk factors, time horizon, assumptions, and conditions that would invalidate the conclusion |

Use timestamps with an explicit timezone. Retrieving an old document today must not make its contents appear newly published. A report refresh must not replace the date of the evidence underneath it.

Preferred source categories include filings, earnings materials, company releases, official contract or regulatory records, patents, reputable reporting, and industry research. Source category alone does not settle claim quality. Evaluate relevance, directness, date, provenance, and incentives for each claim.

Record permitted excerpts and document locations rather than assuming permission to redistribute full source documents. If a source cannot be accessed or checked, expose the limitation.

### Independence and contradictions

Group syndicated stories and articles repeating the same announcement under their common origin. They count as one origin for corroboration. Multiple company-controlled publications also share an origin.

Keep material conflicting evidence visible. Compare reporting periods, definitions, and original documents before treating different numbers as a contradiction. If a conflict remains unresolved, mark the affected claim **Needs Review** and withhold its contribution to rankings and alerts.

## 4. Research lifecycle

| State | Meaning | Eligible use |
| --- | --- | --- |
| Draft | Collected or generated material awaiting evidence checks | Clearly labeled research workspace |
| Needs Review | A material source, date, identity, or contradiction remains unresolved | Visible with the limitation; excluded from rankings and alerts |
| Verified | The stated claim passed documented evidence checks at the recorded assessment time | May contribute to research, subject to freshness and scoring eligibility |
| Stale | A previously assessed claim is due for review or has been overtaken by relevant developments | Historical context with a warning; excluded from current rankings and alerts |
| Retracted | A material claim is withdrawn or disproved | Audit history and correction notices; excluded from active analysis |

Verification applies to the stated claim and its evidence. It does not establish that a company will succeed or that a forecast will occur.

Freshness rules depend on the information type. A market quote, quarterly result, and leadership history require different review schedules. Define and version those schedules before enabling current rankings or alerts. Until a schedule exists, affected records remain ineligible for those uses.

A material correction must identify dependent reports, scores, rankings, and alerts. Reassess or withdraw them, preserve their earlier versions, and show why they changed. Revisit an alert when its original thesis is materially corrected.

## 5. Four assessments with separate meanings

| Assessment | Question answered | What it must not imply |
| --- | --- | --- |
| Confidence | How well does the available evidence support this specific conclusion? | Probability that the share price rises |
| Opportunity | How much research attention does this company merit within a defined peer group and horizon? | Guaranteed upside or a buy instruction |
| Catalyst strength | How material could this event be for the stated company and horizon? | An inherently positive outcome |
| Risk | What supported downside exposures and information gaps affect the thesis? | Safety merely because few risks have been collected |

The target design uses 0–100 scores where an approved method supports them. These are proposed research indices. Neither their scales nor the illustrative bands in earlier engine outlines establish validated accuracy.

### Confidence

Assess source quality, claim relevance, independent corroboration where needed, consistency, freshness, and completeness. Preserve the factor-level explanation. A primary record may directly establish a narrow fact; it does not independently establish every inference drawn from that fact.

Do not calculate confidence by subtracting risk from opportunity. An adverse development can be strongly evidenced. An attractive thesis can be weakly evidenced.

Until a method is evaluated and versioned, display the evidence assessment and **Unassessed** for numeric confidence. A missing score is distinct from a score of zero.

### Opportunity and catalysts

Keep financial strength, evidenced AI exposure, valuation context, commercial developments, and relevant momentum as separate proposed inputs. Theme membership alone does not justify a high score. Require evidence of what the company actually does and what remains uncertain.

Separate an event's existence from its possible effect. Record direction, materiality, horizon, dependencies, and whether the expected effect is already reflected in the thesis. Avoid counting the same event repeatedly through its news coverage, catalyst entry, and opportunity inputs.

Before ranking, define the eligible universe, comparison group, horizon, required fields, and exclusion rules. Label coverage gaps. A company with missing financial or risk evidence must not improve its rank because those fields are absent.

### Risk

Track financial, operational, leadership, market, regulatory, and technology risks with supporting evidence. Where relevant, examine liquidity, cash runway, debt, dilution, trading liquidity, and customer or supplier concentration.

Distinguish observed conditions from possible scenarios. Record severity and likelihood separately only when the assessment method supports them. Otherwise describe the exposure and uncertainty without invented probabilities. Missing risk coverage makes the overall risk assessment **Unassessed**.

### Score explanation

Every published score must show the company and horizon, input coverage, evidence links, factor contributions, method version, assessment time, limitations, and relevant risk context. Display changes with their reasons. Scores from different method versions require a documented comparison rule or recalculation.

## 6. Engine responsibilities

| Engine | Owns | Required output |
| --- | --- | --- |
| Research pipeline | Collection, identity resolution, source normalization, and duplicate detection | Traceable source and evidence records |
| Reliability | Claim checks, contradictions, freshness, and confidence methodology | Evidence assessment, eligibility, and explanation |
| Catalyst | Material event identification and event relationships | Event, direction, horizon, dependencies, and evidence |
| Risk | Supported downside exposures and missing risk coverage | Risk assessment, gaps, and invalidation conditions |
| Opportunity | Research prioritization within a declared universe | Eligible comparison, factor explanation, and ranking |
| Correlation | Historical relationships across companies, themes, sectors, and macro factors | Observation window, inputs, limitations, and reproducible analysis |
| Prediction | Conditional, testable scenarios after validation gates | Horizon, assumptions, evaluation record, and uncertainty |
| Research assistant | Explaining and comparing approved research | Claim-linked answer, evidence dates, and unresolved questions |

Each engine consumes the shared evidence model. It must preserve provenance when producing derived records.

### Correlation and predictive intelligence

Historical association must not be presented as causation. Record the observation window, data coverage, comparison method, and sensitivity to changed conditions. A discovered relationship is a research lead until evaluated.

Evaluate predictive methods using information available at the prediction time. Separate development data from later evaluation periods, compare against declared baselines, document missing or delisted companies, and account for changes in the covered universe. Keep failed results in the record.

Publish numerical probabilities only when calibration has been evaluated for the intended use. Otherwise present conditional scenarios with explicit assumptions. Defer these features until the evidence, risk, and ranking foundations meet their gates.

### Research assistant

The assistant should answer questions from traceable research and identify when additional collection is required. It must distinguish quoted or reported material from its own inference, cite supporting claims, and disclose stale or incomplete coverage.

If evidence is insufficient, explain the gap and the next research question. Do not manufacture a price, filing, confidence score, or explanation to complete an answer. Human users control watchlist changes and consequential actions.

## 7. Dashboard contract

Every company view should put the research thesis, evidence status, dates, and material risks within easy reach. The user should be able to open the original source from the claim it supports.

Each opportunity view must answer:

- Why is this company being surfaced, and within which comparison group?
- What is directly supported, what is inferred, and what is unresolved?
- What changed, when did it occur, and when was it assessed?
- What could weaken or invalidate the thesis?
- How were any displayed scores produced?

Show demo, stale, incomplete, and retracted states clearly. Describe unavailable analysis as unavailable. Empty risk results must not appear as reassurance. Keep sample portfolios visibly separate from any future connected account.

## 8. Development sequence and completion gates

This continuation uses the **Phase 6–10** sequence from the saved ANKORI 2.0 doctrine. Earlier v0.1 phase numbers remain historical planning references. A phase number does not establish implementation progress.

| Phase | Deliverable | Completion gate |
| --- | --- | --- |
| 6 — Reliability foundation | Shared evidence model, provenance, dates, lifecycle, source attribution, and evaluated confidence method | A company report can be traced claim by claim; missing inputs, duplicate origins, stale evidence, contradictions, and corrections are handled; unsupported numeric scores remain withheld |
| 7 — Emerging AI opportunities | Evidence-based themes, catalysts, risk coverage, watchlists, and research prioritization | The comparison universe and horizon are explicit; each ranking explains its inputs and risk; a documented evaluation covers both qualifying and excluded cases |
| 8 — Predictive intelligence | Correlation analysis, conditional scenarios, and portfolio impact research | Reproducible evaluation uses data available at the time, declared baselines, and later test periods; limitations and failure cases are published |
| 9 — AI research assistant | Source-linked questions, comparisons, and summaries | Answers preserve claim provenance and dates, distinguish inference, and handle missing or conflicting evidence correctly |
| 10 — Autonomous research agents | Bounded collection and monitoring workflows | Permissions, resource limits, audit trails, interruption, and review gates are defined and tested; autonomy remains within research scope |

Do not advance because a dashboard panel exists. Advance when the relevant gate has evidence. Useful work within a phase may proceed incrementally while its unfinished capabilities remain labeled.

## 9. Validation and change control

Before enabling a scoring method, create a versioned evaluation set containing strong and weak evidence, one-origin repetition, narrow primary-source facts, conflicting claims, unknown dates, stale records, missing financials, and missing risk coverage. Include a spread of covered company sizes and themes. Separate method development from evaluation and document reviewer disagreements.

Measure claim support, source attribution, duplicate handling, freshness classification, treatment of missing fields, and explanation accuracy. Evaluate numeric scores and calibration separately. Set acceptance criteria before reviewing final evaluation results; retain examples of failure and their effect on eligibility.

Changes to score definitions, weights, freshness rules, or ranking eligibility require a new method version, a recorded reason, comparison with the prior version, and a rollback path. Preserve the underlying evidence and assessment history.

The first implementation milestone is one complete company report with traceable claims and honest missing-data states. Expand coverage after that report satisfies the Phase 6 evidence requirements. Add numerical scoring only as its separate validation gate is met.

## 10. Relationship to existing documents

This draft extends the [Constitution](00_Constitution.md), [Product Vision](01_Product_Vision.md), [System Architecture](02_System_Architecture.md), [Intelligence Engine](03_Intelligence_Engine.md), [Reliability Engine](04_Reliability_Engine.md), [Catalyst Engine](05_Catalyst_Engine.md), and [Risk Engine](06_Risk_Engine.md).

It proposes more specific evidence, missing-data, scoring, and phase-completion rules. Existing engine outlines remain design context. If adopted, these specific rules would resolve ambiguity in the earlier outlines; the constitutional principles remain unchanged. The [implementation status](../ANKORI_STATUS.md) records what the prototype currently supports.
