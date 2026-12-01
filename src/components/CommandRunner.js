import React from 'react';

const SAMPLE_COMMANDS = 'PLACE 0,0,NORTH\nMOVE\nRIGHT\nMOVE\nREPORT';
const EDGE_COMMANDS = 'PLACE 4,4,NORTH\nMOVE\nLEFT\nMOVE\nREPORT';

export default function CommandRunner({ value, onChange, onRun }) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 shadow-xl shadow-black/10">
      <div className="flex items-center justify-between gap-2"><div><p className="eyebrow">BATCH RUNNER</p><h2 className="text-base font-semibold">Command sequence</h2></div><span className="font-mono text-[9px] tracking-widest text-slate-500">ONE COMMAND PER LINE</span></div>
      <textarea className="mt-4 h-[91px] w-full resize-y rounded-md border border-slate-700 bg-slate-950 p-3 font-mono text-[11px] leading-6 text-lime-100 outline-none placeholder:text-slate-600 focus:border-lime-600" value={value} onChange={(event) => onChange(event.target.value)} placeholder={'PLACE 0,0,NORTH\nMOVE\nRIGHT\nREPORT'} aria-label="Commands, one per line" />
      <div className="mt-3 flex items-center justify-between gap-2 max-[480px]:items-start max-[480px]:flex-col">
        <span className="text-[9px] text-slate-400">Example: <button className="text-lime-200 underline underline-offset-2" onClick={() => onChange(SAMPLE_COMMANDS)}>basic route</button> · <button className="text-lime-200 underline underline-offset-2" onClick={() => onChange(EDGE_COMMANDS)}>edge safety</button></span>
        <button className="rounded bg-lime-300 px-3 py-2 font-mono text-[9px] font-semibold text-slate-900 hover:bg-lime-200" onClick={onRun}>Run sequence <span className="pl-2">→</span></button>
      </div>
    </section>
  );
}
