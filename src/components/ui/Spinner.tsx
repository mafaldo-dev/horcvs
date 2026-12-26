interface SpinnerProps {
  size?: "sm" | "lg";
  className?: string;
}

export function Spinner({ size = "sm", className = "" }: SpinnerProps) {
  const dims = size === "lg" ? "w-7 h-7 border-[3px]" : "w-4 h-4 border-2";
  return (
    <span
      className={`inline-block ${dims} rounded-full border-border border-t-ice animate-[spin-slow_0.8s_linear_infinite] ${className}`}
    />
  );
}
