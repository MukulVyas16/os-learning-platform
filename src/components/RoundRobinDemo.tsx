import { useCallback, useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';

interface Process {
  id: number;
  left: number;
}

interface GanttSlice {
  id: number;
  start: number;
  duration: number;
  key: string;
}

const INITIAL_PROCESSES: Process[] = [
  { id: 1, left: 5 },
  { id: 2, left: 3 },
  { id: 3, left: 4 },
  { id: 4, left: 2 },
];

const TOTAL_BURST = INITIAL_PROCESSES.reduce((sum, p) => sum + p.left, 0);

const PROCESS_COLORS: Record<number, string> = {
  1: '#2a5bd7',
  2: '#1f9d78',
  3: '#d9465f',
  4: '#b07d0f',
};

function computeFullSchedule(quantum: number) {
  const queue = INITIAL_PROCESSES.map((p) => ({ ...p }));
  const slices: GanttSlice[] = [];
  let time = 0;
  let index = 0;

  while (queue.length > 0) {
    const p = queue.shift()!;
    const run = Math.min(quantum, p.left);
    slices.push({ id: p.id, start: time, duration: run, key: `${p.id}-${index++}` });
    p.left -= run;
    time += run;
    if (p.left > 0) queue.push(p);
  }

  return { slices, time };
}

export function RoundRobinDemo() {
  const [quantum, setQuantum] = useState(2);
  const [queue, setQueue] = useState<Process[]>(() =>
    INITIAL_PROCESSES.map((p) => ({ ...p })),
  );
  const [slices, setSlices] = useState<GanttSlice[]>([]);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(true);
  const [stepCount, setStepCount] = useState(0);

  const reset = useCallback((nextQuantum?: number) => {
    if (typeof nextQuantum === 'number') {
      setQuantum(nextQuantum);
    }
    setQueue(INITIAL_PROCESSES.map((p) => ({ ...p })));
    setSlices([]);
    setTime(0);
    setStepCount(0);
  }, []);

  const stepForward = useCallback(() => {
    if (queue.length === 0) {
      reset();
      return;
    }

    const [current, ...rest] = queue;
    const run = Math.min(quantum, current.left);
    const updatedLeft = current.left - run;
    const nextQueue = updatedLeft > 0 ? [...rest, { ...current, left: updatedLeft }] : rest;

    setSlices((prev) => [
      ...prev,
      { id: current.id, start: time, duration: run, key: `${current.id}-${stepCount}` },
    ]);
    setQueue(nextQueue);
    setTime((prev) => prev + run);
    setStepCount((prev) => prev + 1);
  }, [quantum, queue, reset, stepCount, time]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const full = computeFullSchedule(quantum);
      setSlices(full.slices);
      setQueue([]);
      setTime(full.time);
      setRunning(false);
    }
  }, [quantum]);

  useEffect(() => {
    if (!running) return;
    const delay = queue.length === 0 ? 1800 : 900;
    const timer = window.setTimeout(() => {
      if (queue.length === 0) {
        reset();
      } else {
        stepForward();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [queue.length, reset, running, stepForward]);

  const handleQuantumChange = (q: number) => {
    reset(q);
    setRunning(true);
  };

  return (
    <div
      className="bg-[rgba(17,28,58,0.88)] border border-[rgba(120,150,255,0.24)] rounded-[14px] p-6 flex flex-col justify-between"
      aria-label="Animated CPU scheduling demo (Round Robin)"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="font-display font-bold text-base text-[#f0f4ff]">
            Round Robin, quantum = {quantum}
          </div>
          <span className="font-mono-num text-sm font-semibold text-[#6a94ff] whitespace-nowrap shrink-0">
            t = {time} / {TOTAL_BURST}
          </span>
        </div>

        {/* Gantt Chart */}
        <div
          className="flex min-h-[58px] bg-[#050a18] border border-[rgba(120,150,255,0.16)] rounded-lg overflow-hidden"
          role="img"
          aria-label="Round Robin Gantt chart timeline"
        >
          {slices.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-xs text-[#9fb0d4]">
              Press Step or Play to dispatch processes
            </div>
          ) : (
            slices.map((slice) => {
              const widthPct = (slice.duration / TOTAL_BURST) * 100;
              return (
                <div
                  key={slice.key}
                  className="animate-slice-grow flex flex-col items-center justify-center text-white font-bold text-xs border-r border-[#050a18]/60 last:border-r-0 shrink-0"
                  style={{
                    width: `${widthPct}%`,
                    backgroundColor: PROCESS_COLORS[slice.id] ?? '#6a94ff',
                  }}
                  title={`P${slice.id}: t=${slice.start} to ${slice.start + slice.duration} (${slice.duration}s)`}
                >
                  <span>P{slice.id}</span>
                  <span className="font-mono-num text-[10px] opacity-85 font-normal">
                    {slice.duration}u
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Time scale */}
        <div className="flex justify-between text-[11px] font-mono-num text-[#9fb0d4] mt-1.5 px-0.5">
          <span>0</span>
          <span>{Math.round(TOTAL_BURST / 2)}</span>
          <span>{TOTAL_BURST}</span>
        </div>

        {/* Ready Queue */}
        <div className="mt-5">
          <div className="text-xs font-medium text-[#9fb0d4] mb-2">
            Ready queue {queue.length === 0 ? '(complete)' : `(${queue.length} waiting)`}
          </div>
          <div className="flex flex-wrap items-center gap-2 min-h-[44px]">
            {queue.length === 0 ? (
              <span className="text-xs text-[#9fb0d4]">All processes finished execution</span>
            ) : (
              queue.map((p) => (
                <div
                  key={p.id}
                  className="w-11 h-11 rounded-lg flex flex-col items-center justify-center text-white font-bold text-xs leading-tight transition-transform duration-150"
                  style={{ backgroundColor: PROCESS_COLORS[p.id] ?? '#6a94ff' }}
                  title={`Process P${p.id}, remaining burst ${p.left}`}
                >
                  <span>P{p.id}</span>
                  <span className="font-mono-num text-[10px] font-normal opacity-90">
                    {p.left}u
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 pt-4 border-t border-[rgba(120,150,255,0.16)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6a94ff] text-[#050a18] text-xs font-semibold hover:bg-[#84a7ff] transition-colors whitespace-nowrap shrink-0"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              stepForward();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(120,150,255,0.28)] text-[#f0f4ff] text-xs font-medium hover:border-[#6a94ff] transition-colors whitespace-nowrap shrink-0"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[rgba(120,150,255,0.28)] text-[#9fb0d4] hover:text-[#f0f4ff] hover:border-[#6a94ff] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            aria-label="Reset simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[#9fb0d4] mr-1">Quantum</span>
          <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#050a18] border border-[rgba(120,150,255,0.18)]">
            {[1, 2, 3, 4].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleQuantumChange(q)}
                className={`px-2 py-1 text-xs font-mono-num rounded-md transition-colors ${
                  quantum === q
                    ? 'bg-[#6a94ff] text-[#050a18] font-semibold'
                    : 'text-[#9fb0d4] hover:text-[#f0f4ff]'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
