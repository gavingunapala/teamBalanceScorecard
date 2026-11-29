import React, { useRef, useState } from 'react';
import { ArrowLeft, RefreshCw, Activity, ShieldAlert, ClipboardList, Sparkles, CheckCircle, FileDown, BarChart3, Laptop } from 'lucide-react';
import ScoreCard from '../ui/ScoreCard';
import RecommendationItem from '../ui/RecommendationItem';
import SaveModal from '../ui/SaveModal';

export default function ResultsView({ evaluation, recommendations, resetAssessment }) {
  const reportRef = useRef();
  const [showSaveModal, setShowSaveModal] = useState(false);

  const getStatusColor = (status) => {
    if (status === 'HIGH') return 'bg-blue-50 border-blue-200 text-blue-700';
    if (status === 'MODERATE') return 'bg-sky-50 border-sky-200 text-sky-700';
    if (status === 'LOW') return 'bg-cyan-50 border-cyan-200 text-cyan-700';
    if (status === 'RED') return 'bg-red-50 border-red-200 text-red-700';
    if (status === 'AMBER') return 'bg-amber-50 border-amber-200 text-amber-700';
    if (status === 'UNAVAILABLE') return 'bg-slate-100 border-slate-200 text-slate-500';
    return 'bg-emerald-50 border-emerald-200 text-emerald-700';
  };

  const getCardBg = (status) => {
    if (status === 'HIGH') return 'bg-blue-50/60 border-blue-200';
    if (status === 'MODERATE') return 'bg-sky-50/60 border-sky-200';
    if (status === 'LOW') return 'bg-cyan-50/60 border-cyan-200';
    if (status === 'RED') return 'bg-red-50/60 border-red-200';
    if (status === 'AMBER') return 'bg-amber-50/60 border-amber-200';
    if (status === 'UNAVAILABLE') return 'bg-slate-50 border-slate-200';
    return 'bg-emerald-50/60 border-emerald-200';
  };

  const downloadPDF = (name) => {
    setShowSaveModal(false);
    if (!name) return;
    import('html2pdf.js').then((html2pdf) => {
      const element = reportRef.current;
      html2pdf.default().set({
        margin: [10, 10],
        filename: `${name}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(element).save();
    });
  };

  const resp = evaluation.responseSummary;

  return (
    <div className="w-full space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center justify-between bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
        <button onClick={resetAssessment} className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 transition-colors font-semibold group">
          <div className="p-1.5 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors"><ArrowLeft className="w-4 h-4" /></div> Retake Assessment
        </button>
        <button onClick={() => setShowSaveModal(true)} className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 transition-colors font-semibold group">
          <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-indigo-100 transition-colors"><FileDown className="w-4 h-4" /></div> Download PDF
        </button>
      </div>

      <div ref={reportRef}>
      {resp && (
        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/40">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-indigo-50 rounded-xl shrink-0">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Profile Summary</h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">{resp.summary}</p>
              <div className="flex flex-wrap gap-4 mt-3">
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                  Technology pressure: {resp.technologyPressureLabel}
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Productivity: {resp.productivityLabel}
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                  Burnout: {resp.burnoutLabel}
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                  Work-life balance: {resp.wlbLabel}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <ScoreCard
          title="Technology Pressure Composite"
          score={evaluation.technologyPressureScore}
          scaleLabel="mean z"
          status={evaluation.technologyPressureStatus}
          statusPrefix="STATUS"
          statusColor={getStatusColor(evaluation.technologyPressureStatus)}
          cardBg={getCardBg(evaluation.technologyPressureStatus)}
          icon={Laptop}
        />
        <ScoreCard 
          title="Productivity Measurement" 
          score={evaluation.productivityScore} 
          status={evaluation.productivityStatus} 
          statusColor={getStatusColor(evaluation.productivityStatus)}
          cardBg={getCardBg(evaluation.productivityStatus)}
          icon={Activity}
        />
        <ScoreCard 
          title="Burnout & Mental Exhaustion" 
          score={evaluation.burnoutScore} 
          status={evaluation.burnoutStatus} 
          statusColor={getStatusColor(evaluation.burnoutStatus)}
          cardBg={getCardBg(evaluation.burnoutStatus)}
          icon={ShieldAlert}
        />
        <ScoreCard 
          title="Work-Life Balance" 
          score={evaluation.wlbScore} 
          status={evaluation.wlbStatus} 
          statusColor={getStatusColor(evaluation.wlbStatus)}
          cardBg={getCardBg(evaluation.wlbStatus)}
          icon={ClipboardList}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        <h3 className="font-bold text-slate-800">Technology-pressure components</h3>
        <p className="mt-1">These are the four factors defined by the thesis. Each factor is standardized using the {evaluation.sampleSize} responses in the updated survey, and the composite is their mean z-score.</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <p>Meeting frequency (z): <strong>{evaluation.technologyUseMeasures.meetingFrequency ?? 'Not available'}</strong></p>
          <p>Daily technology hours (z): <strong>{evaluation.technologyUseMeasures.dailyTechnologyHours ?? 'Not available'}</strong></p>
          <p>Notification overload (z): <strong>{evaluation.technologyUseMeasures.notificationOverload ?? 'Not available'}</strong> <span className="text-xs">(response {evaluation.notificationOverloadScore ?? 'not available'} / 5)</span></p>
          <p>After-hours messages (z): <strong>{evaluation.technologyUseMeasures.afterHoursMessageFrequency ?? 'Not available'}</strong></p>
        </div>
        <p className="mt-3 text-xs">The composite is compared with the distribution calculated from the same survey responses. Status bands remain provisional prototype rules, not validated cut-offs.</p>
        <p className="mt-2 text-xs">The burnout card uses the thesis’s full seven-item composite. The adjusted six-item burnout measure is reserved for the thesis’s multivariable regression analysis.</p>
      </section>

      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
          <div className="p-2 bg-indigo-50 rounded-xl">
            <Sparkles className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Recommendations</h3>
        </div>

        <div className="space-y-4">
          {recommendations.length > 0 ? (
            recommendations.map((rec) => (
              <RecommendationItem key={rec.id} rec={rec} />
            ))
          ) : (
            <div className="py-12 px-6 text-center text-slate-500 border-2 border-dashed border-slate-200 bg-slate-50/30 rounded-3xl flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-100 rounded-full">
                <CheckCircle className="w-10 h-10 text-slate-600" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-700 mb-1">Balanced Profile</h4>
                <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">No rule-based discussion prompt was triggered by these responses. This is a prototype indicator, not a clinical or performance assessment.</p>
              </div>
            </div>
          )}
        </div>
      </section>
      </div>

      <p className="pb-3 text-center text-xs leading-relaxed text-slate-500">
        Research prototype for reflection and discussion. The burnout measure is not a clinical assessment. Outcome status bands are descriptive sample comparisons and have not been validated as universal cut-offs.
      </p>

      <SaveModal open={showSaveModal} onClose={() => setShowSaveModal(false)} onConfirm={downloadPDF} />
      
      <div className="text-center pt-4 pb-10">
        <button onClick={resetAssessment} className="inline-flex items-center gap-2 text-sm bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 px-6 py-3 rounded-xl transition-all font-bold shadow-sm hover:shadow-md">
          <RefreshCw className="w-4 h-4" /> Start New Session
        </button>
      </div>
    </div>
  );
}
