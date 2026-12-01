import React from 'react';
import { formatReport, TABLE_SIZE } from '../simulator/robot';

const DIRECTION_ARROWS = { NORTH: '↑', EAST: '→', SOUTH: '↓', WEST: '←' };

export default function Tabletop({ robot }) {
  const cells = [];
  for (let y = TABLE_SIZE - 1; y >= 0; y -= 1) {
    for (let x = 0; x < TABLE_SIZE; x += 1) {
      const occupied = robot?.x === x && robot?.y === y;
      cells.push(
        <div
          className={`grid-pattern relative grid place-items-center border-b border-r border-slate-700 ${occupied ? 'bg-lime-950/60' : 'bg-slate-800'}`}
          key={`${x}-${y}`}
          aria-label={`Table cell ${x}, ${y}`}
        >
          <span className="absolute left-1.5 top-1 text-[8px] text-slate-500">{x},{y}</span>
          {occupied && (
            <span className="robot-enter grid h-9 w-9 place-items-center rounded-xl border border-lime-200/60 bg-lime-300 text-2xl font-bold text-slate-900 shadow-lg shadow-lime-300/20" role="img" aria-label={`Robot facing ${robot.facing}`}>
              {DIRECTION_ARROWS[robot.facing]}
            </span>
          )}
        </div>,
      );
    }
  }

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 shadow-xl shadow-black/10" aria-label="Robot tabletop">
      <div className="flex items-center justify-between">
        <div><p className="eyebrow">LIVE TABLE</p><h2 className="text-base font-semibold">Top-down view</h2></div>
        <span className="rounded border border-slate-700 px-2 py-1 font-mono text-[9px] tracking-widest text-slate-400">5 × 5 UNITS</span>
      </div>
      <div className="mt-3 text-center font-mono text-[10px] tracking-[.2em] text-slate-400">N</div>
      <div className="mx-auto mt-2 w-full max-w-[390px] rounded-lg border border-slate-600 bg-slate-950 p-2 shadow-lg shadow-black/30">
        <div className="grid aspect-square grid-cols-5 border-l border-t border-slate-700">{cells}</div>
      </div>
      <div className="mt-2 text-center font-mono text-[10px] tracking-[.2em] text-slate-400">W <span className="px-2 text-slate-600">·</span> E</div>
      <p className="mt-2 text-center text-[10px] text-slate-500">Origin <strong className="font-mono font-normal text-slate-300">(0,0)</strong> at the southwest corner</p>
      <div className="mt-4 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/70 p-3">
        <div className="grid h-8 w-8 place-items-center rounded-md bg-lime-950 text-lg text-lime-300">{robot ? DIRECTION_ARROWS[robot.facing] : '—'}</div>
        <div><p className="eyebrow">CURRENT POSITION</p><strong className="font-mono text-xs font-medium text-lime-100">{formatReport(robot)}</strong></div>
        {robot && <span className="ml-auto font-mono text-[9px] tracking-wider text-lime-200">FACING {robot.facing}</span>}
      </div>
    </section>
  );
}
