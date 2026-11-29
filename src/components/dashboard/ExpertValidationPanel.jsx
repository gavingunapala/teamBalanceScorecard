import React from 'react';

export default function ExpertValidationPanel({
  endpoint,
  setEndpoint,
  loadSummary,
  summary,
  loading = false,
  error = '',
  showConnection = false,
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">
      <div>
        <h3 className="font-bold text-slate-800">Expert recommendation validation</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Summary ratings from the 12-person expert panel. These are review feedback, not proof that the recommendations improve outcomes.
        </p>
      </div>

      {showConnection && (
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="expert-validation-url">Apps Script web app URL</label>
          <input
            id="expert-validation-url"
            type="url"
            value={endpoint}
            onChange={(event) => setEndpoint(event.target.value)}
            placeholder="Paste the deployed Apps Script /exec URL"
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
          <button
            type="button"
            onClick={loadSummary}
            disabled={loading}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? 'Loading…' : 'Load panel results'}
          </button>
        </div>
      )}

      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {summary && !summary.ready && (
        <p className="rounded-lg bg-white px-3 py-2 text-sm text-slate-700">
          Collecting complete responses: <strong>{summary.eligibleResponses} of {summary.requiredResponses}</strong>. Aggregate ratings appear after the twelfth eligible response.
        </p>
      )}

      {summary?.ready && (
        <>
          <p className="text-sm font-semibold text-emerald-800">Based on {summary.eligibleResponses} expert responses</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {Object.entries(summary.ratings).map(([key, item]) => (
              <div key={key} className="rounded-xl border border-white bg-white p-3">
                <p className="text-xs font-semibold text-slate-700">{item.label}</p>
                <p className="mt-1 text-sm text-slate-600">
                  Mean <strong>{item.mean}/5</strong> · rated 4–5: <strong>{item.favorablePercent}%</strong>
                </p>
                <p className="mt-1 text-xs text-indigo-700">{item.interpretation}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">{summary.note}</p>
        </>
      )}

      {summary?.hypotheses?.length > 0 && (
        <div className="space-y-2 border-t border-indigo-100 pt-4">
          <h4 className="text-sm font-bold text-slate-800">Thesis hypothesis alignment</h4>
          {summary.hypotheses.map((hypothesis) => (
            <div key={hypothesis.id} className="rounded-lg bg-white px-3 py-2 text-xs text-slate-600">
              <p><strong>{hypothesis.id}:</strong> {hypothesis.statement}</p>
              <p className="mt-1">Thesis result: ρ = {hypothesis.rho}, p = {hypothesis.p} · Expert item: {hypothesis.validationItem}</p>
              <p className="mt-1 font-medium text-indigo-700">
                {hypothesis.panelMean != null ? `Panel mean ${hypothesis.panelMean}/5 · ${hypothesis.favorablePercent}% rated 4–5 · ` : ''}{hypothesis.panelResult}
              </p>
            </div>
          ))}
          <p className="text-xs text-slate-500">H2 has no matching recommendation rating in the current expert form. Its quantitative thesis result is shown for context and has not been expert-rated here.</p>
        </div>
      )}
    </section>
  );
}
