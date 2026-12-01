import React from 'react';

export default function ActivityLog({ notice, history }) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 shadow-xl shadow-black/10">
      <div className="flex items-center justify-between"><div><p className="eyebrow">EVENT LOG</p><h2 className="text-base font-semibold">Latest activity</h2></div><span className="font-mono text-[9px] tracking-widest text-slate-500">{history.length} EVENTS</span></div>
      <p className="mt-4 border-l-2 border-lime-400 bg-lime-950/40 px-3 py-2 text-[10px] text-lime-100" role="status">{notice}</p>
      <div className="scrollbar-thin mt-2 max-h-24 overflow-auto" aria-live="polite">
        {history.length === 0 ? <p className="text-[10px] text-slate-500">Your commands and reports will appear here.</p> : history.slice(0, 6).map((item, index) => (
          <div className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 py-1.5 text-[9px] text-slate-300" key={`${item.command}-${index}`}><code className="font-mono text-lime-300">{item.command}</code><span>{item.result}</span></div>
        ))}
      </div>
    </section>
  );
}
