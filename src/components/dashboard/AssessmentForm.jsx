import React from 'react';
import { ArrowLeft, ClipboardList } from 'lucide-react';

const agreementLabels = [
  'Strongly Disagree',
  'Disagree',
  'Neutral',
  'Agree',
  'Strongly Agree',
];

const productivityQuestions = [
  { key: 'prodQ1', label: 'Remote-work tools help me complete my work faster.' },
  { key: 'prodQ2', label: 'I can focus effectively while working remotely.' },
  { key: 'prodQ3', label: 'Virtual collaboration tools improve team productivity.' },
  { key: 'prodMeetingInterruptions', label: 'Frequent meetings interrupt my work.', reverse: true },
  { key: 'prodQ4', label: 'I complete my tasks on time.' },
  { key: 'prodQ5', label: 'I feel productive in my current remote or hybrid work arrangement.' },
  { key: 'prodQ6', label: 'Communication tools help me collaborate effectively.' },
  { key: 'prodMeetingDelays', label: 'I experience delays because of too many meetings.', reverse: true },
];

const burnoutQuestions = [
  { key: 'burnQ3', label: 'I feel mentally exhausted after work.' },
  { key: 'burnQ4', label: 'I feel overwhelmed by work notifications.' },
  { key: 'burnQ5', label: 'Back-to-back meetings drain my energy.' },
  { key: 'burnQ6', label: 'I struggle to disconnect from work.' },
  { key: 'burnQ7', label: 'I feel stressed due to constant communication.' },
  { key: 'burnQ8', label: 'I feel emotionally tired because of remote work.' },
  { key: 'burnQ9', label: 'I feel burned out because of remote-work expectations.' },
];

const workLifeQuestions = [
  { key: 'wlbQ1', label: 'I can maintain a healthy balance between work and personal life.' },
  { key: 'wlbQ2', label: 'I have enough personal time after work.' },
  { key: 'wlbQ3', label: 'Remote work improves my flexibility.' },
  { key: 'wlbQ4', label: 'My job interferes with my family or personal activities.', reverse: true },
  { key: 'wlbQ5', label: 'My organization supports work-life balance.' },
  { key: 'wlbQ6', label: 'I feel healthy in my current work arrangement.' },
];

const preferenceOptions = [
  'Fewer meetings',
  'No-meeting blocks',
  'Reduced after-hours messages',
  'Better communication guidelines',
  'Flexible work hours',
  'Better mental health support',
];

function QuestionCard({ question, value, onChange, color }) {
  const accent = color === 'blue' ? '#2563eb' : color === 'indigo' ? '#4f46e5' : color === 'violet' ? '#7c3aed' : '#64748b';
  const labels = agreementLabels;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200/70 bg-white p-5">
      <label htmlFor={question.key} className="block text-sm font-medium leading-relaxed text-slate-700">
        {question.label}
        {question.reverse && <span className="ml-1 text-xs font-semibold text-slate-500">(reverse scored)</span>}
      </label>
      <fieldset>
        <legend className="sr-only">Choose an agreement level for: {question.label}</legend>
        <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label={question.label}>
          {labels.map((answer, index) => {
            const option = index + 1;
            const selected = Number(value) === option;
            return (
              <label key={option} className="relative block cursor-pointer">
                <input
                  id={option === 1 ? question.key : `${question.key}-${option}`}
                  className="peer sr-only"
                  type="radio"
                  name={question.key}
                  value={option}
                  checked={selected}
                  required
                  aria-label={`${option}: ${answer}`}
                  onChange={(event) => onChange(question.key, event.target.value)}
                />
                <span className={`flex min-h-12 flex-col items-center justify-center rounded-lg border-2 px-2 py-2 text-sm font-bold transition-colors peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 ${selected ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50'}`} style={selected ? { borderColor: accent, backgroundColor: accent } : undefined}>
                  <span>{option}</span>
                  <span className="sr-only">{answer}</span>
                </span>
              </label>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-500">
          <span>1 · Strongly Disagree</span><span>5 · Strongly Agree</span>
        </div>
        <p className="sr-only" aria-live="polite">{value == null ? 'No response selected' : `Selected ${value}, ${labels[Number(value) - 1]}`}</p>
      </fieldset>
    </div>
  );
}

function Section({ title, count, color, questions, formData, onSliderChange }) {
  const headingColor = color === 'blue' ? 'text-blue-700 border-blue-200' : color === 'indigo' ? 'text-indigo-700 border-indigo-200' : color === 'violet' ? 'text-violet-700 border-violet-200' : 'text-slate-700 border-slate-300';
  return (
    <section className="space-y-4">
      <h3 className={`flex items-center gap-3 border-b-2 pb-3 text-sm font-bold ${headingColor}`}>
        <span className="h-3 w-3 shrink-0 rounded-full bg-current" />
        <span>{title} ({count} items)</span>
      </h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {questions.map((question) => (
          <QuestionCard key={question.key} question={question} value={formData[question.key]} onChange={onSliderChange} color={color} />
        ))}
      </div>
    </section>
  );
}

function SelectField({ id, label, value, onChange, options, placeholder, required = true, hint }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label>
      <select
        id={id}
        value={value}
        required={required}
        onChange={(event) => onChange(id, event.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      >
        <option value="" disabled>{placeholder || 'Select an answer'}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {hint && <p className="text-xs leading-relaxed text-slate-500">{hint}</p>}
    </div>
  );
}

function NumberField({ id, label, value, onChange, hint }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label>
      <input
        id={id}
        type="number"
        min="0"
        max="24"
        step="0.5"
        required
        value={value}
        onChange={(event) => onChange(id, event.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      {hint && <p className="text-xs leading-relaxed text-slate-500">{hint}</p>}
    </div>
  );
}

export default function AssessmentForm({ formData, handleSliderChange, handleFieldChange, processAssessment, validationError }) {
  const frequencyOptions = [
    { value: '1', label: '0–1 meetings per day' },
    { value: '2', label: '2–4 meetings per day' },
    { value: '3', label: '5–7 meetings per day' },
  ];
  const frequencyScale = [
    { value: '1', label: 'Never' },
    { value: '2', label: 'Rarely' },
    { value: '3', label: 'Sometimes' },
    { value: '4', label: 'Often' },
    { value: '5', label: 'Very often' },
  ];

  return (
    <div className="w-full rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-slate-200/50 md:p-10">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="rounded-xl bg-indigo-50 p-2.5"><ClipboardList className="h-6 w-6 text-indigo-600" /></div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Team Tech Balance Scorecard</h2>
          <p className="mt-1 text-sm text-slate-500">Data collection across remote-work technology usage, productivity, burnout and mental exhaustion, and work-life balance.</p>
        </div>
      </div>

      <form onSubmit={processAssessment} className="space-y-10">
        <Section title="Productivity Measurement" count={8} color="indigo" questions={productivityQuestions} formData={formData} onSliderChange={handleSliderChange} />
        <Section title="Burnout & Mental Exhaustion" count={7} color="slate" questions={burnoutQuestions} formData={formData} onSliderChange={handleSliderChange} />
        <Section title="Work-Life Balance" count={6} color="violet" questions={workLifeQuestions} formData={formData} onSliderChange={handleSliderChange} />

        <section className="space-y-5 border-t border-slate-100 pt-7">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Thesis Technology-Pressure Measures</h3>
            <p className="mt-1 text-xs text-slate-500">Meeting frequency, daily technology hours, notification overload (the burnout item above), and after-hours message frequency are the four thesis factors. Notification overload is asked once and used in the full burnout composite, as in the thesis questionnaire.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <SelectField id="meetingFrequency" label="How many virtual meetings do you attend per day?" value={formData.meetingFrequency} onChange={handleFieldChange} options={frequencyOptions} />
            <NumberField
              id="dailyTechnologyHours"
              label="How many hours per day do you use remote-work tools?"
              value={formData.dailyTechnologyHours}
              onChange={handleFieldChange}
              hint="Enter a number of hours from 0 to 24."
            />
            <SelectField id="afterHoursMessageFrequency" label="How often do you receive work messages after working hours?" value={formData.afterHoursMessageFrequency} onChange={handleFieldChange} options={frequencyScale} hint="Consider frequency separately from whether a message is urgent or part of on-call work." />
            <SelectField id="afterHoursReplyExpectation" label="How often are you expected to reply after working hours?" value={formData.afterHoursReplyExpectation} onChange={handleFieldChange} options={[
              { value: 'never', label: 'Never' },
              { value: 'rarely', label: 'Rarely' },
              { value: 'sometimes', label: 'Sometimes' },
              { value: 'often', label: 'Often' },
              { value: 'always', label: 'Always' },
            ]} hint="Context only; this answer is used to tailor discussion recommendations." />
          </div>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-7">
          <label htmlFor="userPreference" className="block text-sm font-semibold text-slate-700">Which change would improve your work experience most?</label>
          <select id="userPreference" required value={formData.userPreference} onChange={(event) => handleFieldChange('userPreference', event.target.value)} className="w-full max-w-xl rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200">
            <option value="" disabled>Select an improvement area</option>
            {preferenceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </section>

        <div className="border-t border-slate-100 pt-5">
          {validationError && <p role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{validationError}</p>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-4 text-[15px] font-bold tracking-wide text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 md:w-auto md:min-w-[280px]">
            View scorecard <ArrowLeft className="h-4 w-4 rotate-180" />
          </button>
        </div>
      </form>
    </div>
  );
}
