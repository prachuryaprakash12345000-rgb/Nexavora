const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric INR amount with ₹ and Indian digit grouping (e.g. ₹11,100).
 * Safely clamps non-finite or negative numbers to 0 so calculators never show NaN or negative values.
 */
export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${inrFormatter.format(safe)}`;
}

/**
 * Formats an integer with Indian digit grouping without currency symbol (e.g. 4,000).
 */
export function formatNumberIN(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  return inrFormatter.format(safe);
}

/**
 * Validates an Indian 10-digit WhatsApp/mobile number.
 * Accepts raw 10 digits or optional +91 / 91 / 0 prefix with spaces or dashes.
 */
export function validateIndianPhone(raw: string): {
  isValid: boolean;
  normalized10: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      isValid: false,
      normalized10: '',
      error: 'WhatsApp number is required.',
    };
  }

  // Strip spaces, hyphens, parentheses
  let digits = trimmed.replace(/[\s\-()]/g, '');
  if (digits.startsWith('+91') && digits.length === 13) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^\d{10}$/.test(digits)) {
    return {
      isValid: false,
      normalized10: digits,
      error: 'Please enter a valid 10-digit Indian WhatsApp number.',
    };
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      isValid: false,
      normalized10: digits,
      error: 'Indian mobile numbers must start with 6, 7, 8, or 9.',
    };
  }

  return {
    isValid: true,
    normalized10: digits,
  };
}
