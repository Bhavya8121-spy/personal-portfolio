"use client";

import { useEffect, useState } from "react";
import { Bot, Flag, Play, RotateCcw, StepForward } from "lucide-react";
import styles from "./rover-lab.module.css";

const width = 9;
const terrain = [
  ".........",
  "..#####..",
  ".........",
  "..###.#..",
  ".........",
].join("");
const start = 18, gate = 22, goal = 26;

// A tiny, labelled calibration set for the simulated distance sensor (cm).
const samples = [
  { cm: 8, blocked: true }, { cm: 16, blocked: true }, { cm: 24, blocked: true },
  { cm: 34, blocked: false }, { cm: 46, blocked: false }, { cm: 57, blocked: false },
];

function shortestRoute(blocked: boolean) {
  const frontier = [start];
  const parent = new Map<number, number>([[start, -1]]);
  for (let head = 0; head < frontier.length; head++) {
    const cell = frontier[head];
    if (cell === goal) break;
    for (const [dx, dy] of [[1, 0], [0, -1], [0, 1], [-1, 0]]) {
      const x = cell % width + dx, y = Math.floor(cell / width) + dy;
      const next = y * width + x;
      if (x < 0 || x >= width || y < 0 || y >= terrain.length / width ||
        terrain[next] === "#" || (blocked && next === gate) || parent.has(next)) continue;
      parent.set(next, cell);
      frontier.push(next);
    }
  }
  const path = [];
  for (let id = goal; id !== -1; id = parent.get(id)!) path.push(id);
  return path.reverse();
}

function direction(from: number, to: number) {
  return ({ 1: "E", "-1": "W", [width]: "S", [-width]: "N" })[to - from];
}

export function RoverLab() {
  const [reading, setReading] = useState(18);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const neighbors = [...samples].sort((a,b) => Math.abs(a.cm-reading) - Math.abs(b.cm-reading)).slice(0, 3);
  const votes = neighbors.filter(s => s.blocked).length;
  const blocked = votes >= 2;
  const route = shortestRoute(blocked);
  const total = route.length - 1;
  const cell = route[step];
  const finished = step === total;

  useEffect(() => {
    if (!running || step >= total) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === total) setRunning(false);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [running, step, total]);

  function reset() { setRunning(false); setStep(0); }

  return <section id="rover-lab" aria-labelledby="rover-title" className={styles.lab}>
    <div className={styles.top}>
      <div><p className={styles.kicker}>Interactive robotics lab</p><h2 id="rover-title">Give the rover a route.</h2></div>
      <p>Change the sensor reading, then send the rover across the testbed. Its next turn starts with a classification.</p>
    </div>
    <div className={styles.console}>
      <div className={styles.field}>
        <div className={styles.fieldHeader}><strong>Navigation grid</strong><span>9 × 5</span></div>
        <div className={styles.map} role="img" aria-label={`Rover at column ${cell % width + 1}, row ${Math.floor(cell / width)+1}. Gate ${blocked ? "blocked" : "open"}. Route length ${total} moves.`}>
          {Array.from(terrain, (tile, i) => <div key={i} className={styles.tile} data-wall={tile === "#"} data-path={route.includes(i)} data-gate={i === gate}>
            {i === goal ? <Flag size={16}/> : i === gate ? (blocked ? "×" : "◇") : route.includes(i) ? "·" : ""}
          </div>)}
          <div className={styles.rover} style={{left: `${(cell%width)*100/width}%`, top: `${Math.floor(cell/width)*20}%`}}><Bot size={23}/></div>
        </div>
        <div className={styles.actions}>
          <button onClick={() => { if (finished) setStep(0); setRunning(!running); }}><Play size={15}/>{running ? "Pause" : finished ? "Run again" : "Run rover"}</button>
          <button disabled={running || finished} onClick={() => setStep(step+1)}><StepForward size={15}/>Step</button>
          <button aria-label="Reset rover" onClick={reset}><RotateCcw size={15}/></button>
        </div>
      </div>
      <div className={styles.telemetry}>
        <div><h3>Perception <small>Machine learning</small></h3>
          <label htmlFor="distance">Sensor distance <b>{reading} cm</b></label>
          <input id="distance" type="range" min="6" max="60" value={reading} onChange={e=>{reset();setReading(Number(e.target.value));}}/>
          <p>The three nearest calibration samples vote. {blocked ? votes : 3-votes} of 3 classify the gate as <strong>{blocked ? "blocked" : "open"}</strong>.</p>
        </div>
        <div><h3>Path planning <small>Robotics</small></h3>
          <p>Breadth-first search found a shortest route of <strong>{total} moves</strong> {blocked ? "around the blocked gate." : "through the open gate."}</p></div>
        <div><h3>Command queue <small>Software engineering</small></h3>
          <div className={styles.queue} aria-label="Upcoming commands">{route.slice(step+1,step+5).map((next,i)=><span key={step+i}>{direction(route[step+i],next)}</span>)}</div>
          <p role="status">{finished ? "Goal reached. Queue drained." : `${step} of ${total} commands executed. First in, first out.`}</p>
        </div>
      </div>
    </div>
  </section>;
}
