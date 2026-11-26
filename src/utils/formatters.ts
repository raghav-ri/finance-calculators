/**
 * Strict Indian numbering and numeric input sanitization utilities.
 * Uses en-IN locale grouping (lakhs & crores), never Western millions.
 */

const inrIntegerFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrPlainIntegerFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats an amount in exact Indian Rupees: e.g., ₹1,50,000 or ₹1,25,00,000.
 */
export function formatINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0';
  const rounded = Math.round(value);
  if (Object.is(rounded, -0)) return '₹0';
  return inrIntegerFormatter.format(rounded);
}

/**
 * Formats an integer using Indian comma grouping without currency symbol: e.g., 1,50,000.
 */
export function formatIndianNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Math.round(value);
  if (Object.is(rounded, -0)) return '0';
  return inrPlainIntegerFormatter.format(rounded);
}

/**
 * Formats large Indian Rupee amounts compactly in Lakhs (L) and Crores (Cr):
 * e.g., ₹1.25 Cr, ₹45.5 L, ₹85,000.
 */
export function formatCompactINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0';
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);

  if (abs >= 1_00_00_000) {
    const crores = abs / 1_00_00_000;
    const formatted = crores >= 100 ? crores.toFixed(1) : crores.toFixed(2);
    return `${sign}₹${trimTrailingZeros(formatted)} Cr`;
  }
  if (abs >= 1_00_000) {
    const lakhs = abs / 1_00_000;
    const formatted = lakhs >= 100 ? lakhs.toFixed(1) : lakhs.toFixed(2);
    return `${sign}₹${trimTrailingZeros(formatted)} L`;
  }
  return `${sign}${formatINR(abs)}`;
}

function trimTrailingZeros(numStr: string): string {
  return numStr.replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

/**
 * Formats a duration given in total months into human-readable years & months.
 */
export function formatTenureFromMonths(totalMonths: number): string {
  if (!Number.isFinite(totalMonths) || totalMonths <= 0) return '0 mos';
  const monthsRounded = Math.round(totalMonths);
  const years = Math.floor(monthsRounded / 12);
  const months = monthsRounded % 12;

  if (years === 0) return `${months} ${months === 1 ? 'mo' : 'mos'}`;
  if (months === 0) return `${years} ${years === 1 ? 'yr' : 'yrs'}`;
  return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
}

/**
 * Strictly sanitizes raw user text into a safe, bounded finite number.
 * Strips commas, currency symbols, whitespace, and invalid characters.
 */
export function sanitizeNumericInput(
  raw: string,
  min: number,
  max: number,
  allowDecimal = false,
): number {
  if (typeof raw !== 'string') return min;
  const cleaned = allowDecimal
    ? raw.replace(/[^0-9.]/g, '')
    : raw.replace(/[^0-9]/g, '');

  // Collapse multiple decimal points if present
  const parts = cleaned.split('.');
  const normalized =
    parts.length > 1 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned;

  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed)) return min;

  return clampNumber(parsed, min, max);
}

/**
 * Clamps a numeric value safely to [min, max], returning min if non-finite.
 */
export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
