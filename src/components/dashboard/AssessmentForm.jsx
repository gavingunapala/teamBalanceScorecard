import React from 'react';
import { ClipboardList, ArrowLeft } from 'lucide-react';

const colors = {
  indigo: { track: '#6366f1', bg: '#eef2ff', text: '#4338ca', border: '#c7d2fe' },
  slate:  { track: '#64748b', bg: '#f1f5f9', text: '#475569', border: '#cbd5e1' },
  violet: { track: '#8b5cf6', bg: '#f5f3ff', text: '#6d28d9', border: '#ddd6fe' },
};

const sliderLabels = [
  { value: 1, label: 'Strongly Disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly Agree' },
];

export default function AssessmentForm({ formData, handleSliderChange, handleSelectChange, processAssessment }) {
  const renderSlider = (key, value, accent) => {
    const c = colors[accent];
    const pct = (value - 1) * 25;
    const currentLabel = sliderLabels.find(s => s.value === value)?.label;
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <input
            type="range" min="1" max="5" step="1"
            value={value}
            onChange={(e) => handleSliderChange(key, e.target.value)}
            className="w-full h-2 bg-slate-200 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md"
            style={{
              background: `linear-gradient(to right, ${c.track} ${pct}%, #e2e8f0 ${pct}%)`,
              accentColor: c.track,
            }}
          />
          <span
            className="font-mono px-3 py-1.5 rounded-lg text-base font-bold w-24 text-center shadow-sm shrink-0 text-xs"
            style={{ backgroundColor: c.bg, color: c.text, border: `1px solid ${c.border}` }}
          >
            {currentLabel}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 w-full shadow-2xl shadow-slate-200/50 transform transition-all duration-500">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-8">
        <div className="p-2.5 bg-indigo-50 rounded-xl">
          <ClipboardList className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Comprehensive Digital Balance Diagnostic</h2>
          <p className="text-sm text-slate-500 mt-0.5">Assess your workplace technology interactions across 21 indicators mapped to Productivity, Burnout, and Work-Life Balance.</p>
        </div>
      </div>

      <form onSubmit={processAssessment} className="space-y-10">
        {/* Productivity Blocks */}
        <div className="space-y-6">
          <h3 className="text-indigo-700 font-bold text-sm pb-3 border-b-2 border-indigo-200 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-indigo-500 shrink-0"></span> <span>Dimension 1: Task Productivity (6 items)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">1. Remote work tools (Zoom, Slack, Teams) help me complete my work faster.</label>
              {renderSlider('prodQ1', formData.prodQ1, 'indigo')}
            </div>
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">2. I can focus effectively while working remotely.</label>
              {renderSlider('prodQ2', formData.prodQ2, 'indigo')}
            </div>
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">3. Virtual collaboration tools improve team productivity.</label>
              {renderSlider('prodQ3', formData.prodQ3, 'indigo')}
            </div>
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">4. I complete my tasks on time.</label>
              {renderSlider('prodQ4', formData.prodQ4, 'indigo')}
            </div>
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">5. I feel productive in my current remote/hybrid work environment.</label>
              {renderSlider('prodQ5', formData.prodQ5, 'indigo')}
            </div>
            <div className="space-y-3 p-5 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">6. Communication tools help me collaborate effectively.</label>
              {renderSlider('prodQ6', formData.prodQ6, 'indigo')}
            </div>
          </div>
        </div>

        {/* Burnout Strain Blocks */}
        <div className="space-y-6">
          <h3 className="text-slate-700 font-bold text-sm pb-3 border-b-2 border-slate-300 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-slate-400 shrink-0"></span> <span>Dimension 2: Occupational Burnout Strain (9 items)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">1. Frequent meetings interrupt my work.</label>
              {renderSlider('burnQ1', formData.burnQ1, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">2. I experience delays because of too many meetings.</label>
              {renderSlider('burnQ2', formData.burnQ2, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">3. I feel mentally exhausted after work.</label>
              {renderSlider('burnQ3', formData.burnQ3, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">4. I feel overwhelmed by work notifications.</label>
              {renderSlider('burnQ4', formData.burnQ4, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">5. Back-to-back meetings drain my energy.</label>
              {renderSlider('burnQ5', formData.burnQ5, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">6. I struggle to disconnect from work.</label>
              {renderSlider('burnQ6', formData.burnQ6, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">7. I feel stressed due to constant communication.</label>
              {renderSlider('burnQ7', formData.burnQ7, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">8. I feel emotionally tired because of remote work.</label>
              {renderSlider('burnQ8', formData.burnQ8, 'slate')}
            </div>
            <div className="space-y-3 p-5 bg-slate-50/40 rounded-xl border border-slate-200/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">9. I feel burned out because of remote work expectations.</label>
              {renderSlider('burnQ9', formData.burnQ9, 'slate')}
            </div>
          </div>
        </div>

        {/* Work-Life Balance Blocks */}
        <div className="space-y-6">
          <h3 className="text-violet-700 font-bold text-sm pb-3 border-b-2 border-violet-200 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-violet-400 shrink-0"></span> <span>Dimension 3: Work-Life Balance Strength (6 items)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">1. I can maintain a healthy balance between work and personal life.</label>
              {renderSlider('wlbQ1', formData.wlbQ1, 'violet')}
            </div>
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">2. I have enough personal time after work.</label>
              {renderSlider('wlbQ2', formData.wlbQ2, 'violet')}
            </div>
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">3. Remote work improves my flexibility.</label>
              {renderSlider('wlbQ3', formData.wlbQ3, 'violet')}
            </div>
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">4. My job interferes with my family/personal activities. (reversed)</label>
              {renderSlider('wlbQ4', formData.wlbQ4, 'violet')}
            </div>
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">5. My organization supports work-life balance.</label>
              {renderSlider('wlbQ5', formData.wlbQ5, 'violet')}
            </div>
            <div className="space-y-3 p-5 bg-violet-50/40 rounded-xl border border-violet-100/50">
              <label className="text-slate-700 block font-medium leading-relaxed text-sm">6. I feel healthy in my current work arrangement.</label>
              {renderSlider('wlbQ6', formData.wlbQ6, 'violet')}
            </div>
          </div>
        </div>

        {/* Prescriptive Preferences */}
        <div className="space-y-4 pt-6 border-t border-slate-100">
          <label className="text-slate-700 block font-semibold">Which organizational support policy would improve your daily work experience most?</label>
          <select value={formData.userPreference} onChange={(e) => handleSelectChange(e.target.value)} className="w-full max-w-lg bg-white border border-slate-300 px-4 py-3.5 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm hover:border-slate-400 cursor-pointer">
            <option value="Fewer meetings">Fewer meetings (Reduced meeting density)</option>
            <option value="No-meeting blocks">No-meeting blocks (Guaranteed deep work windows)</option>
            <option value="Reduced after-hours messages">Reduced after-hours messages (Strict digital separation)</option>
            <option value="Better communication guidelines">Better communication guidelines (Clear async protocol)</option>
            <option value="Flexible work hours">Flexible work hours (Core hours + autonomy)</option>
            <option value="Better mental health support">Better mental health support (Counseling & rest days)</option>
          </select>
        </div>

        <div className="pt-4">
          <button type="submit" className="w-full md:w-auto md:min-w-[280px] flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 tracking-wide transform hover:-translate-y-0.5 text-[15px]">
            Analyze My Digital Scorecard <ArrowLeft className="w-4 h-4 rotate-180" />
          </button>
        </div>
      </form>
    </div>
  );
}
