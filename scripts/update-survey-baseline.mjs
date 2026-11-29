// Rebuild aggregate references locally; respondent-level records are never written to the app.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [headers, ...rows] = JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
const expected = {
  J: 'How many virtual meetings do you attend per day?', L: 'How often do you receive work messages after working hours?',
  N: 'How many hours per day do you spend using remote work tools?', O: 'Remote work tools help me complete my work faster.',
  P: 'I can focus effectively while working remotely.', Q: 'Virtual collaboration tools improve team productivity.',
  R: 'Frequent meetings interrupt my work.', S: 'I complete tasks on time.', T: 'I feel productive in my current remote/hybrid work environment.',
  U: 'Communication tools help me collaborate effectively.', V: 'I experience delays because of too many meetings.',
  W: 'I feel mentally exhausted after work.', X: 'I feel overwhelmed by work notifications.', Y: 'Back-to-back meetings drain my energy.',
  Z: 'I struggle to disconnect from work.', AA: 'I feel stressed due to constant communication.', AB: 'I feel emotionally tired because of remote work.',
  AC: 'I feel burned out because of remote work expectations.', AD: 'I can maintain a healthy balance between work and personal life.',
  AE: 'I have enough personal time after work.', AF: 'Remote work improves my flexibility.', AG: 'My job interferes with family/personal activities.',
  AH: 'My organization supports work-life balance.', AI: 'I feel healthy in my current work arrangement.',
};
for (const [column, question] of Object.entries(expected)) {
  if (headers[column]?.trim() !== question) throw new Error(`Unexpected question in column ${column}; verify the survey mapping before proceeding.`);
}
if (rows.length < 2) throw new Error('At least two response rows are required.');
const keys = { productivity: ['O','P','Q','R','S','T','U','V'], burnout: ['W','X','Y','Z','AA','AB','AC'], wlb: ['AD','AE','AF','AG','AH','AI'] };
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const sd = values => Math.sqrt(values.reduce((sum, value) => sum + (value - mean(values)) ** 2, 0) / (values.length - 1));
const round = value => Number(value.toFixed(8));
const numeric = (row, column, index, min, max, integer = false) => {
  const raw = row[column];
  const value = raw == null || String(raw).trim() === '' ? NaN : Number(raw);
  if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) throw new Error(`Invalid or missing ${column} in response row ${index + 2}; no reference values were written.`);
  return value;
};
const results = rows.map((row, index) => {
  const result = {};
  for (const [name, columns] of Object.entries(keys)) result[name] = mean(columns.map(column => {
    const value = numeric(row, column, index, 1, 5, true);
    return ['R','V','AG'].includes(column) ? 6 - value : value;
  }));
  const meeting = String(row.J || '').trim().replace(/[–—−]/g, '-');
  result.meetingFrequency = { '0-1': 1, '2-4': 2, '5-7': 3 }[meeting];
  if (!result.meetingFrequency) throw new Error(`Invalid or missing J in response row ${index + 2}; no reference values were written.`);
  result.dailyTechnologyHours = numeric(row, 'N', index, 0, 24);
  result.afterHoursMessageFrequency = numeric(row, 'L', index, 1, 5, true);
  result.notificationOverload = numeric(row, 'X', index, 1, 5, true);
  return result;
});
const names = ['productivity','burnout','wlb','meetingFrequency','dailyTechnologyHours','afterHoursMessageFrequency','notificationOverload'];
const arrays = Object.fromEntries(names.map(name => [name, results.map(row => row[name])]));
const stats = Object.fromEntries(names.map(name => [name, { mean: mean(arrays[name]), sd: sd(arrays[name]) }]));
if (names.some(name => !Number.isFinite(stats[name].sd) || stats[name].sd === 0)) throw new Error('A reference standard deviation is zero or invalid.');
const factors = ['meetingFrequency','dailyTechnologyHours','afterHoursMessageFrequency','notificationOverload'];
const pressure = results.map(row => mean(factors.map(name => (row[name] - stats[name].mean) / stats[name].sd)));
stats.pressureComposite = { mean: mean(pressure), sd: sd(pressure) };
if (!Number.isFinite(stats.pressureComposite.sd) || stats.pressureComposite.sd === 0) throw new Error('Pressure composite standard deviation is zero or invalid.');
const baseline = { sampleSize: results.length, ...Object.fromEntries(Object.entries(stats).map(([name, value]) => [name, { mean: round(value.mean), sd: round(value.sd) }])) };
const ranks = values => values.map(value => {
  const less = values.filter(other => other < value).length;
  const equal = values.filter(other => other === value).length;
  return less + (equal + 1) / 2;
});
const spearman = (left, right) => {
  const a = ranks(left), b = ranks(right), ma = mean(a), mb = mean(b);
  return a.reduce((sum, value, i) => sum + (value - ma) * (b[i] - mb), 0) /
    Math.sqrt(a.reduce((sum, value) => sum + (value - ma) ** 2, 0) * b.reduce((sum, value) => sum + (value - mb) ** 2, 0));
};
const relationships = [
  ['Meeting frequency and burnout', 'meetingFrequency', 'burnout'],
  ['Daily technology hours and burnout', 'dailyTechnologyHours', 'burnout'],
  ['Notification overload and productivity', 'notificationOverload', 'productivity'],
  ['Burnout and productivity', 'burnout', 'productivity'],
  ['Burnout and work-life balance', 'burnout', 'wlb'],
];
const labels = { productivity: 'Productivity', burnout: 'Burnout (seven items)', wlb: 'Work-life balance', meetingFrequency: 'Meeting frequency (coded 1–3)', dailyTechnologyHours: 'Daily technology hours', afterHoursMessageFrequency: 'After-hours messages (1–5)', notificationOverload: 'Notification overload (1–5)', pressureComposite: 'Technology pressure (mean z-score)' };
const report = `# Updated survey reference analysis\n\nSource: \`docs/Copy of my quiz (Responses).xlsx\`, first worksheet. The workbook contains ${results.length} response rows; every scorecard field was present and valid for all ${results.length}. Eligibility and duplicate submissions have not been independently verified.\n\nThe application uses these descriptive references. Means and sample standard deviations are calculated from respondent-level scores, with reverse scoring (6 − response) for both meeting-interruption items and the work-life interference item. Meeting categories 0–1, 2–4, and 5–7 are coded 1, 2, and 3. Technology pressure averages the four factor z-scores; its distribution uses the same respondents.\n\n| Measure | Mean | Sample SD |\n| --- | ---: | ---: |\n${Object.entries(stats).map(([name, v]) => `| ${labels[name]} | ${v.mean.toFixed(4)} | ${v.sd.toFixed(4)} |`).join('\n')}\n\n| Relationship | Spearman rho | n |\n| --- | ---: | ---: |\n${relationships.map(([label, x, y]) => `| ${label} | ${spearman(arrays[x], arrays[y]).toFixed(3)} | ${results.length} |`).join('\n')}\n\nThese are descriptive correlations with average ranks for ties, not tests of causation. P-values, regression models, exclusions, reliability and sensitivity analyses have not been re-estimated here; do not substitute these numbers into the thesis without a complete research analysis. Notification overload is also part of the full burnout score, so associations involving that outcome can include item overlap. Status bands are provisional, not validated cut-offs.\n\nRecreate the aggregate references and this report in PowerShell from the project directory: \`powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/refresh-baseline.ps1\`. This reads the workbook locally and does not copy individual responses into the application.\n`;
writeFileSync(path.join(root, 'src/utils/surveyBaseline.json'), JSON.stringify(baseline, null, 2) + '\n');
writeFileSync(path.join(root, 'docs/survey-reference-analysis.md'), report);
console.log(`Updated aggregate survey references for ${results.length} responses.`);
