# Employee Tech Balance

A research prototype based on the thesis `MS25912616_Thesis_Draft_Corrected_Figures_and_Tables_v2 (1).docx`.

## Thesis measures

- **Productivity:** mean of the eight thesis items; reverse score the two negatively worded meeting-interruption items using `6 - response`.
- **Burnout:** mean of the seven thesis items. Notification overload is retained in this full composite, matching the thesis measure.
- **Adjusted burnout:** mean of the six burnout items excluding notification overload. The thesis defines this measure for its multiple regression; the app calculates it separately and does not use it as the main burnout score.
- **Work–life balance:** mean of the six thesis items; reverse score the family/personal interference item using `6 - response`.
- **Technology-pressure factors:** meeting frequency, daily technology-use hours, notification overload, and after-hours message frequency. The composite is the mean of these four standardized factors. All references use the 149 responses in `../docs/Copy of my quiz (Responses).xlsx` and sample standard deviations.

## Scoring limits

The notification-overload reference values are mean 2.8121 and sample SD 0.8805. The app calculates and displays the complete four-factor composite and compares it with the distribution from the same survey responses. See [the survey reference analysis](docs/survey-reference-analysis.md) for the full calculations, limitations, and instructions to recalculate them.

Outcome statuses compare scores with the thesis sample means and standard deviations. The Green/Amber/Red bands and recommendation triggers are provisional prototype rules, not validated thresholds, clinical assessments, or employee performance ratings. Recommendations are discussion prompts grounded in the thesis findings and participants’ reported preferences.

The form requires responses to all 21 composite items and the three numeric/categorical technology-pressure measures. The after-hours reply-expectation field is contextual and helps tailor boundary recommendations; it is not one of the four composite factors.

## Run locally

```sh
npm install
npm run dev
```
