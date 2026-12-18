import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/cn';

interface QuantityInputProps {
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  label: string;
  className?: string;
}

export function QuantityInput({
  value,
  onChange,
  min = 0,
  max = 999,
  label,
  className,
}: QuantityInputProps) {
  const safeVal = Number.isFinite(value) ? Math.max(min, Math.min(max, Math.round(value))) : min;

  const handleDecrement = () => {
    if (safeVal > min) onChange(safeVal - 1);
  };

  const handleIncrement = () => {
    if (safeVal < max) onChange(safeVal + 1);
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={safeVal <= min}
        aria-label={`Decrease ${label}`}
        className="w-8 h-8 rounded-full border border-[#3A2E8A] bg-[#0B0C28] text-[#F5F7FA] inline-flex items-center justify-center hover:border-[#FF941F] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
      >
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={safeVal}
        aria-label={label}
        onChange={(e) => {
          const parsed = parseInt(e.target.value, 10);
          if (Number.isNaN(parsed)) {
            onChange(min);
          } else {
            onChange(Math.max(min, Math.min(max, parsed)));
          }
        }}
        className="w-12 h-8 rounded-lg border border-[#3A2E8A] bg-[#070816] text-center text-sm font-semibold text-[#F5F7FA] focus:border-[#FF941F] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={safeVal >= max}
        aria-label={`Increase ${label}`}
        className="w-8 h-8 rounded-full border border-[#3A2E8A] bg-[#0B0C28] text-[#F5F7FA] inline-flex items-center justify-center hover:border-[#FF941F] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
      >
        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
