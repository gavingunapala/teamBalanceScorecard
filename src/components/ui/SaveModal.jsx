import React, { useState, useEffect, useRef } from 'react';
import { FileDown, X } from 'lucide-react';

export default function SaveModal({ open, onClose, onConfirm }) {
  const [name, setName] = useState('My Digital Scorecard');
  const inputRef = useRef();

  useEffect(() => {
    if (open) {
      setName('My Digital Scorecard');
      setTimeout(() => inputRef.current?.select(), 100);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 p-8 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-xl">
              <FileDown className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Save PDF Report</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <label className="text-sm font-semibold text-slate-600 block mb-2">File name</label>
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onConfirm(name); if (e.key === 'Escape') onClose(); }}
          className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all mb-6"
          placeholder="Enter report name"
        />

        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            Cancel
          </button>
          <button onClick={() => onConfirm(name)} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-bold hover:from-indigo-700 hover:to-blue-700 transition-all shadow-lg shadow-indigo-200">
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}