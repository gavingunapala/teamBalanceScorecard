# Employee Tech Balance — System Diagram

## Assessment and scoring flow

```mermaid
flowchart TD
    U[Participant] --> F[Complete thesis questionnaire items]
    F --> C[Complete meeting, daily technology hours, and after-hours message measures]
    C --> V{All required responses present?}
    V -->|No| F
    V -->|Yes| S[Score productivity, full burnout, adjusted burnout, and work-life balance]
    S --> P[Standardize the three technology factors from the quantitative CSV]
    S --> N[Read notification overload from the burnout item]
    P --> T[Standardize notification overload from the quantitative CSV]
    N --> T
    T --> TP[Calculate four-factor mean z-score and sample comparison]
    TP --> R[Generate provisional, evidence-linked discussion prompts]
    R --> O[Display scorecard and limitations]
```

## Implementation notes

- Productivity, burnout, and work-life balance use the thesis item sets and reverse-scoring rules.
- The full burnout score includes notification overload. The adjusted six-item score excludes it and is reserved for the regression outcome defined in the thesis.
- The technology-pressure composite uses meeting frequency, daily technology hours, notification overload, and after-hours message frequency. Its factor references and composite distribution are calculated from the 90-row quantitative CSV.
- Green/Amber/Red statuses and recommendation trigger values are provisional prototype rules, not validated thresholds.
