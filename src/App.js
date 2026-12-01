import React, { useState } from 'react';
import { applyCommand, formatReport, parseCommand, TABLE_SIZE } from './simulator/robot';

const SAMPLE_COMMANDS = 'PLACE 0,0,NORTH\nMOVE\nRIGHT\nMOVE\nREPORT';
const EDGE_COMMANDS = 'PLACE 4,4,NORTH\nMOVE\nLEFT\nMOVE\nREPORT';

function App() {
  const [robot, setRobot] = useState(null);
  const [commandText, setCommandText] = useState('');
  const [history, setHistory] = useState([]);
  const [notice, setNotice] = useState('Place the robot to begin.');

  function runOne(rawCommand) {
    const normalized = rawCommand.trim();
    if (!normalized) return;

    const parsed = parseCommand(normalized);
    if (!parsed) {
      setHistory((items) => [{ command: normalized, result: 'Invalid command. Use PLACE X,Y,F, MOVE, LEFT, RIGHT, or REPORT.' }, ...items]);
      setNotice('Command not recognized.');
      return;
    }

    const result = applyCommand(robot, parsed);
    setRobot(result.robot);
    setNotice(result.message);
    setHistory((items) => [{ command: normalized.toUpperCase(), result: result.message }, ...items]);
  }

  function runSequence() {
    const commands = commandText.split(/\r?\n/).filter((line) => line.trim());
    if (commands.length === 0) {
      setNotice('Enter one or more commands first.');
      return;
    }

    let nextRobot = robot;
    const entries = [];
    commands.forEach((rawCommand) => {
      const normalized = rawCommand.trim();
      const parsed = parseCommand(normalized);
      if (!parsed) {
        entries.push({ command: normalized, result: 'Invalid command. Use PLACE X,Y,F, MOVE, LEFT, RIGHT, or REPORT.' });
        return;
      }
      const result = applyCommand(nextRobot, parsed);
      nextRobot = result.robot;
      entries.push({ command: normalized.toUpperCase(), result: result.message });
    });

    setRobot(nextRobot);
    setHistory((items) => [...entries.reverse(), ...items].slice(0, 50));
    setNotice(entries[0]?.result || 'Commands processed.');
    setCommandText('');
  }

  function runControl(command) {
    runOne(command);
  }

  function resetSimulation() {
    setRobot(null);
    setHistory([]);
    setNotice('Simulation reset. Place the robot to begin.');
  }

  const cells = [];
  for (let y = TABLE_SIZE - 1; y >= 0; y -= 1) {
    for (let x = 0; x < TABLE_SIZE; x += 1) {
      const occupied = robot?.x === x && robot?.y === y;
      cells.push(
        <div className={`cell${occupied ? ' cell-occupied' : ''}`} key={`${x}-${y}`} aria-label={`Table cell ${x}, ${y}`}>
          <span className="cell-coordinate">{x},{y}</span>
          {occupied && <span className="robot" role="img" aria-label={`Robot facing ${robot.facing}`}>{directionArrow(robot.facing)}</span>}
        </div>,
      );
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">R</div>
        <div>
          <p className="eyebrow">SIMULATION LAB · 01</p>
          <h1>Tabletop Robot</h1>
        </div>
        <button className="reset-button" onClick={resetSimulation}>Reset</button>
      </header>

      <section className="intro-row">
        <div>
          <p className="eyebrow accent">5 × 5 GRID · NO FALLS ALLOWED</p>
          <h2>Plan a safe route.</h2>
          <p className="intro-copy">Place your robot anywhere on the tabletop, then guide it one move at a time.</p>
        </div>
        <div className={`status-pill${robot ? ' is-ready' : ''}`}><span className="status-dot" />{robot ? 'Robot on table' : 'Awaiting placement'}</div>
      </section>

      <div className="workspace">
        <section className="board-panel panel" aria-label="Robot tabletop">
          <div className="panel-heading">
            <div><p className="eyebrow">LIVE TABLE</p><h3>Top-down view</h3></div>
            <span className="board-size">5 × 5 UNITS</span>
          </div>
          <div className="axis-label axis-y">N</div>
          <div className="grid-wrap"><div className="table-grid">{cells}</div></div>
          <div className="axis-label axis-x">W <span>·</span> E</div>
          <div className="coordinate-note">Origin <strong>(0,0)</strong> at the southwest corner</div>
          <div className="robot-readout">
            <div className="readout-icon">{robot ? directionArrow(robot.facing) : '—'}</div>
            <div><p className="eyebrow">CURRENT POSITION</p><strong>{formatReport(robot)}</strong></div>
            {robot && <span className="facing-label">FACING {robot.facing}</span>}
          </div>
        </section>

        <section className="controls-panel panel">
          <div className="panel-heading"><div><p className="eyebrow">COMMAND DECK</p><h3>Controls</h3></div><span className="keyboard-hint">READY</span></div>
          <div className="place-card">
            <div><span className="step-number">01</span><strong>Place the robot</strong></div>
            <p>Enter a coordinate and choose its starting direction.</p>
            <PlaceForm onPlace={(command) => runControl(command)} />
          </div>
          <div className="move-card">
            <div className="move-card-heading"><div><span className="step-number">02</span><strong>Navigate</strong></div><span className="muted-small">{robot ? 'ACTIVE' : 'PLACE FIRST'}</span></div>
            <div className="move-pad">
              <button className="command-button turn-left" onClick={() => runControl('LEFT')} disabled={!robot} aria-label="Turn left">↶<span>LEFT</span></button>
              <button className="command-button move-forward" onClick={() => runControl('MOVE')} disabled={!robot} aria-label="Move forward">↑<span>MOVE</span></button>
              <button className="command-button turn-right" onClick={() => runControl('RIGHT')} disabled={!robot} aria-label="Turn right">↷<span>RIGHT</span></button>
            </div>
            <button className="report-button" onClick={() => runControl('REPORT')} disabled={!robot}><span>◉</span> REPORT POSITION <kbd>↵</kbd></button>
          </div>
        </section>
      </div>

      <div className="lower-grid">
        <section className="commands-panel panel">
          <div className="panel-heading"><div><p className="eyebrow">BATCH RUNNER</p><h3>Command sequence</h3></div><span className="muted-small">ONE COMMAND PER LINE</span></div>
          <textarea value={commandText} onChange={(event) => setCommandText(event.target.value)} placeholder={'PLACE 0,0,NORTH\nMOVE\nRIGHT\nREPORT'} aria-label="Commands, one per line" />
          <div className="sequence-footer"><span>Example: <button className="text-button" onClick={() => setCommandText(SAMPLE_COMMANDS)}>basic route</button> · <button className="text-button" onClick={() => setCommandText(EDGE_COMMANDS)}>edge safety</button></span><button className="run-button" onClick={runSequence}>Run sequence <span>→</span></button></div>
        </section>
        <section className="activity-panel panel">
          <div className="panel-heading"><div><p className="eyebrow">EVENT LOG</p><h3>Latest activity</h3></div><span className="muted-small">{history.length} EVENTS</span></div>
          <p className="notice" role="status">{notice}</p>
          <div className="history-list" aria-live="polite">
            {history.length === 0 ? <p className="empty-history">Your commands and reports will appear here.</p> : history.slice(0, 6).map((item, index) => (
              <div className="history-entry" key={`${item.command}-${index}`}><code>{item.command}</code><span>{item.result}</span></div>
            ))}
          </div>
        </section>
      </div>
      <footer>ROBOT SIMULATOR <span>·</span> TABLE BOUNDS 0–4 <span>·</span> SAFE MOVEMENT ENABLED</footer>
    </main>
  );
}

function PlaceForm({ onPlace }) {
  const [x, setX] = useState('0');
  const [y, setY] = useState('0');
  const [facing, setFacing] = useState('NORTH');

  function submit(event) {
    event.preventDefault();
    onPlace(`PLACE ${x},${y},${facing}`);
  }

  return (
    <form className="place-form" onSubmit={submit}>
      <label>X<input type="number" min="0" max="4" value={x} onChange={(event) => setX(event.target.value)} /></label>
      <label>Y<input type="number" min="0" max="4" value={y} onChange={(event) => setY(event.target.value)} /></label>
      <label className="facing-select">FACING<select value={facing} onChange={(event) => setFacing(event.target.value)}><option>NORTH</option><option>EAST</option><option>SOUTH</option><option>WEST</option></select></label>
      <button type="submit" className="place-button">PLACE <span>↗</span></button>
    </form>
  );
}

function directionArrow(facing) {
  return { NORTH: '↑', EAST: '→', SOUTH: '↓', WEST: '←' }[facing];
}

export default App;
