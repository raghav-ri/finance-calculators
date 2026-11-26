import { useEffect, useState, type ChangeEvent } from 'react';
import {
  formatCompactINR,
  formatIndianNumber,
  sanitizeNumericInput,
} from '../utils/formatters';

export interface QuickPreset {
  label: string;
  value: number;
}

interface NumberSliderInputProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  unitType?: 'currency' | 'percent' | 'years' | 'months';
  presets?: QuickPreset[];
  helperText?: string;
}

export function NumberSliderInput({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  unitType = 'currency',
  presets,
  helperText,
}: NumberSliderInputProps) {
  const allowDecimal = step < 1;

  const formatDisplay = (val: number) => {
    if (unitType === 'currency') return formatIndianNumber(val);
    return allowDecimal ? String(Number(val.toFixed(2))) : String(Math.round(val));
  };

  const [draft, setDraft] = useState<string>(formatDisplay(value));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setDraft(formatDisplay(value));
    }
  }, [value, isFocused]);

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow user to type freely while keeping only numeric chars and optional dot
    const stripped = allowDecimal
      ? raw.replace(/[^0-9.]/g, '')
      : raw.replace(/[^0-9]/g, '');
    setDraft(stripped);

    if (stripped !== '' && stripped !== '.') {
      const parsed = sanitizeNumericInput(stripped, min, max, allowDecimal);
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    const sanitized = sanitizeNumericInput(draft, min, max, allowDecimal);
    onChange(sanitized);
    setDraft(formatDisplay(sanitized));
  };

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = sanitizeNumericInput(e.target.value, min, max, allowDecimal);
    onChange(val);
  };

  const progressPercent =
    max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;

  const suffix =
    unitType === 'percent'
      ? '%'
      : unitType === 'years'
        ? 'Yrs'
        : unitType === 'months'
          ? 'Mos'
          : null;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-sm font-medium text-[#0F172A]"
        >
          {label}
        </label>

        <div className="flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#059669] focus-within:bg-[#FFFFFF] focus-within:ring-1 focus-within:ring-[#059669]">
          {unitType === 'currency' && (
            <span className="mr-1 text-sm font-semibold text-[#475569]">₹</span>
          )}
          <input
            id={id}
            type="text"
            inputMode={allowDecimal ? 'decimal' : 'numeric'}
            value={draft}
            onFocus={() => {
              setIsFocused(true);
              setDraft(allowDecimal ? String(value) : String(Math.round(value)));
            }}
            onChange={handleTextChange}
            onBlur={handleBlur}
            aria-label={label}
            className="tabular-nums w-28 bg-transparent text-right text-sm font-semibold text-[#0F172A] focus:outline-none sm:w-32"
          />
          {suffix && (
            <span className="ml-1.5 text-xs font-semibold text-[#475569]">
              {suffix}
            </span>
          )}
        </div>
      </div>

      {/* Synchronized Range Slider */}
      <div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleSliderChange}
          aria-label={`${label} slider`}
          className="rl-slider"
          style={{
            background: `linear-gradient(to right, #059669 0%, #059669 ${progressPercent}%, #E2E8F0 ${progressPercent}%, #E2E8F0 100%)`,
          }}
        />
        <div className="tabular-nums mt-1 flex items-center justify-between text-[11px] text-[#64748B]">
          <span>
            {unitType === 'currency' ? formatCompactINR(min) : `${min}${suffix ? ` ${suffix}` : ''}`}
          </span>
          {helperText && (
            <span className="text-center font-medium text-[#475569]">
              {helperText}
            </span>
          )}
          <span>
            {unitType === 'currency' ? formatCompactINR(max) : `${max}${suffix ? ` ${suffix}` : ''}`}
          </span>
        </div>
      </div>

      {/* Quick-Select Pills */}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {presets.map((preset) => {
            const isSelected = Math.abs(value - preset.value) < 0.001;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChange(preset.value)}
                className={`tabular-nums rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#059669] bg-[#059669]/10 text-[#059669] font-semibold'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
