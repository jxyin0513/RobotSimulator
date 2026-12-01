import React, { useState } from 'react';
import ActivityLog from './components/ActivityLog';
import CommandRunner from './components/CommandRunner';
import ControlDeck from './components/ControlDeck';
import Tabletop from './components/Tabletop';
import { processCommands } from './simulator/commandProcessor';

function App() {
  const [robot, setRobot] = useState(null);
  const [commandText, setCommandText] = useState('');
  const [history, setHistory] = useState([]);
  const [notice, setNotice] = useState('Place the robot to begin.');

  function runCommands(rawCommands) {
    const outcome = processCommands(robot, rawCommands);
    if (outcome.entries.length === 0) return null;

    setRobot(outcome.robot);
    setHistory((items) => [...outcome.entries.slice().reverse(), ...items].slice(0, 50));
    setNotice(outcome.notice);
    return outcome;
  }

  function runSequence() {
    const commands = commandText.split(/\r?\n/).filter((line) => line.trim());
    if (commands.length === 0) {
      setNotice('Enter one or more commands first.');
      return;
    }
    runCommands(commands);
    setCommandText('');
  }

  function resetSimulation() {
    setRobot(null);
    setHistory([]);
    setNotice('Simulation reset. Place the robot to begin.');
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 pb-5 pt-6 sm:px-8">
        <header className="flex items-center gap-3 border-b border-slate-800 pb-5">
          <div className="grid h-10 w-10 rotate-[-4deg] place-items-center rounded-xl bg-lime-300 font-display text-xl font-bold text-slate-900" aria-hidden="true">R</div>
          <div><p className="eyebrow">SIMULATION LAB · 01</p><h1 className="font-display text-base font-semibold">Tabletop Robot</h1></div>
          <button className="ml-auto rounded-lg border border-slate-700 px-3 py-2 text-[11px] text-slate-300 hover:border-lime-700 hover:text-lime-200" onClick={resetSimulation}>Reset</button>
        </header>

        <section className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-end">
          <div><p className="eyebrow text-lime-300">5 × 5 GRID · NO FALLS ALLOWED</p><h2 className="font-display text-2xl font-semibold tracking-tight">Plan a safe route.</h2><p className="mt-2 text-xs text-slate-400">Place your robot anywhere on the tabletop, then guide it one move at a time.</p></div>
          <div className={`flex w-fit items-center gap-2 rounded-full border px-3 py-2 font-mono text-[10px] ${robot ? 'border-lime-900 text-lime-100' : 'border-slate-700 text-slate-300'}`}><span className={`h-1.5 w-1.5 rounded-full ${robot ? 'bg-lime-300 shadow-[0_0_10px_#c4f56b80]' : 'bg-slate-500'}`} />{robot ? 'Robot on table' : 'Awaiting placement'}</div>
        </section>

        <div className="grid gap-4 lg:grid-cols-[1.08fr_.92fr]">
          <Tabletop robot={robot} />
          <ControlDeck robot={robot} onCommand={(command) => runCommands([command])} />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <CommandRunner value={commandText} onChange={setCommandText} onRun={runSequence} />
          <ActivityLog notice={notice} history={history} />
        </div>
        <footer className="pt-5 text-center font-mono text-[8px] tracking-[.12em] text-slate-600">ROBOT SIMULATOR <span className="px-2 text-lime-400">·</span> TABLE BOUNDS 0–4 <span className="px-2 text-lime-400">·</span> SAFE MOVEMENT ENABLED</footer>
      </div>
    </main>
  );
}

export default App;
