# Updated survey reference analysis

Source: `docs/Copy of my quiz (Responses).xlsx`, first worksheet. The workbook contains 149 response rows; every scorecard field was present and valid for all 149. Eligibility and duplicate submissions have not been independently verified.

The application uses these descriptive references. Means and sample standard deviations are calculated from respondent-level scores, with reverse scoring (6 − response) for both meeting-interruption items and the work-life interference item. Meeting categories 0–1, 2–4, and 5–7 are coded 1, 2, and 3. Technology pressure averages the four factor z-scores; its distribution uses the same respondents.

| Measure | Mean | Sample SD |
| --- | ---: | ---: |
| Productivity | 3.6309 | 0.5355 |
| Burnout (seven items) | 2.9051 | 0.7417 |
| Work-life balance | 3.3915 | 0.5867 |
| Meeting frequency (coded 1–3) | 1.8591 | 0.6262 |
| Daily technology hours | 6.4765 | 1.3385 |
| After-hours messages (1–5) | 1.9799 | 1.0684 |
| Notification overload (1–5) | 2.8121 | 0.8805 |
| Technology pressure (mean z-score) | 0.0000 | 0.8052 |

| Relationship | Spearman rho | n |
| --- | ---: | ---: |
| Meeting frequency and burnout | 0.374 | 149 |
| Daily technology hours and burnout | 0.378 | 149 |
| Notification overload and productivity | -0.288 | 149 |
| Burnout and productivity | -0.442 | 149 |
| Burnout and work-life balance | -0.352 | 149 |

These are descriptive correlations with average ranks for ties, not tests of causation. P-values, regression models, exclusions, reliability and sensitivity analyses have not been re-estimated here; do not substitute these numbers into the thesis without a complete research analysis. Notification overload is also part of the full burnout score, so associations involving that outcome can include item overlap. Status bands are provisional, not validated cut-offs.

Recreate the aggregate references and this report in PowerShell from the project directory: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/refresh-baseline.ps1`. This reads the workbook locally and does not copy individual responses into the application.
