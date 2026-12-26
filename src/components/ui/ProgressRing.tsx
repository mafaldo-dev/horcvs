interface ProgressRingProps {
  percent: number;
}

const CIRCUMFERENCE = 339.292; // 2 * PI * 54

export function ProgressRing({ percent }: ProgressRingProps) {
  const offset = CIRCUMFERENCE - (CIRCUMFERENCE * percent) / 100;
  return (
    <div className="relative w-[100px] h-[100px] mx-auto mb-5">
      <svg viewBox="0 0 120 120" className="w-[100px] h-[100px] -rotate-90">
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--color-border)" strokeWidth="4" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="var(--color-ice)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-semibold text-ice">
        {percent}%
      </div>
    </div>
  );
}
