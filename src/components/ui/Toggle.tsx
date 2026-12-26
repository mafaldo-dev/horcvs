interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

export function Toggle({ checked, onChange, id }: ToggleProps) {
  return (
    <label htmlFor={id} className="relative inline-block w-11 h-6 cursor-pointer shrink-0">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        className="absolute inset-0 rounded-full bg-border transition-colors peer-checked:bg-ice
                   after:content-[''] after:absolute after:w-4 after:h-4 after:rounded-full after:bg-bg
                   after:top-1 after:left-1 after:transition-transform peer-checked:after:translate-x-5"
      />
    </label>
  );
}
