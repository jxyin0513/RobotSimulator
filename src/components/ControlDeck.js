import React, { useState } from 'react';

export default function ControlDeck({ robot, onCommand }) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 shadow-xl shadow-black/10">
      <div className="flex items-center justify-between">
        <div><p className="eyebrow">COMMAND DECK</p><h2 className="text-base font-semibold">Controls</h2></div>
        <span className="rounded border border-lime-900 px-2 py-1 font-mono text-[9px] tracking-widest text-lime-200">READY</span>
      </div>
      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
        <div className="flex items-center gap-2"><span className="font-mono text-[10px] text-lime-300">01</span><strong className="text-xs">Place the robot</strong></div>
        <p className="mb-3 mt-2 text-[10px] text-slate-400">Enter a coordinate and choose its starting direction.</p>
        <PlacementForm onPlace={(command) => onCommand(command)} />
      </div>
      <div className="mt-5">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="font-mono text-[10px] text-lime-300">02</span><strong className="text-xs">Navigate</strong></div><span className="font-mono text-[9px] tracking-wider text-slate-500">{robot ? 'ACTIVE' : 'PLACE FIRST'}</span></div>
        <div className="mx-auto mt-3 grid w-4/5 grid-cols-3 gap-2 sm:w-3/4">
          <CommandButton label="LEFT" symbol="↶" disabled={!robot} onClick={() => onCommand('LEFT')} />
          <CommandButton label="MOVE" symbol="↑" disabled={!robot} onClick={() => onCommand('MOVE')} accent />
          <CommandButton label="RIGHT" symbol="↷" disabled={!robot} onClick={() => onCommand('RIGHT')} />
        </div>
        <button className="mt-1 flex h-10 w-full items-center gap-2 rounded-md border border-lime-900 bg-lime-950/60 px-3 font-mono text-[9px] tracking-widest text-lime-200 transition hover:bg-lime-900/60 disabled:cursor-not-allowed disabled:opacity-40" onClick={() => onCommand('REPORT')} disabled={!robot}>
          <span className="text-sm">◉</span> REPORT POSITION <kbd className="ml-auto text-slate-500">↵</kbd>
        </button>
      </div>
    </section>
  );
}

function CommandButton({ label, symbol, disabled, onClick, accent = false }) {
  return (
    <button className={`h-[60px] rounded-lg border bg-gradient-to-br from-slate-800 to-slate-900 text-xl transition hover:-translate-y-px hover:border-lime-500 hover:text-lime-300 disabled:cursor-not-allowed disabled:opacity-40 ${accent ? 'border-lime-900 text-lime-300' : 'border-slate-700 text-slate-200'}`} onClick={onClick} disabled={disabled} aria-label={label}>
      {symbol}<span className="mt-1 block font-mono text-[8px] tracking-widest text-slate-400">{label}</span>
    </button>
  );
}

function PlacementForm({ onPlace }) {
  const [x, setX] = useState('0');
  const [y, setY] = useState('0');
  const [facing, setFacing] = useState('NORTH');
  const fieldClass = 'mt-1 h-[34px] w-full rounded border border-slate-700 bg-slate-800 px-2 font-mono text-[11px] text-slate-100 outline-none focus:border-lime-500';

  function submit(event) {
    event.preventDefault();
    onPlace(`PLACE ${x},${y},${facing}`);
  }

  return (
    <form className="grid grid-cols-[54px_54px_minmax(92px,1fr)_auto] items-end gap-2 max-[420px]:grid-cols-2" onSubmit={submit}>
      <label className="font-mono text-[8px] tracking-widest text-slate-400">X<input className={fieldClass} type="number" min="0" max="4" value={x} onChange={(event) => setX(event.target.value)} /></label>
      <label className="font-mono text-[8px] tracking-widest text-slate-400">Y<input className={fieldClass} type="number" min="0" max="4" value={y} onChange={(event) => setY(event.target.value)} /></label>
      <label className="font-mono text-[8px] tracking-widest text-slate-400">FACING<select className={`${fieldClass} text-[9px]`} value={facing} onChange={(event) => setFacing(event.target.value)}><option>NORTH</option><option>EAST</option><option>SOUTH</option><option>WEST</option></select></label>
      <button type="submit" className="h-[34px] rounded bg-lime-300 px-3 font-mono text-[9px] font-semibold tracking-wider text-slate-900 hover:bg-lime-200 max-[420px]:col-start-2">PLACE <span className="pl-1">↗</span></button>
    </form>
  );
}
