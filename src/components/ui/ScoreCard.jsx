import React from 'react';

export default function ScoreCard({ title, score, scaleLabel = '/ 5.0', status, statusPrefix = 'STATUS', statusColor, cardBg, icon: Icon }) {
  return (
    <div className={`p-6 rounded-3xl border shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 ${cardBg || 'bg-white border-slate-200'}`}>
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-24 h-24" />
      </div>
      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest relative z-10">{title}</span>
      <div className="text-4xl font-black mt-3 mb-4 text-slate-800 relative z-10">
        {score ?? '—'} {score != null && scaleLabel && <span className="text-xs font-semibold text-slate-400">{scaleLabel}</span>}
      </div>
      <div className={`inline-flex px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold border ${statusColor} relative z-10 shadow-sm`}>
        {statusPrefix}: {status}
      </div>
    </div>
  );
}
