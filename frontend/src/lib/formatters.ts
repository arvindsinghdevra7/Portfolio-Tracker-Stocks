/**
 * Indian Rupee formatting: 832600 -> "₹8,32,600"
 */
export function formatINR(amount: number, showDecimals = false): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}

/**
 * Signed Indian Rupee: 12450 -> "+₹12,450", -3200 -> "-₹3,200"
 */
export function formatSignedINR(amount: number): string {
  const sign = amount > 0 ? "+" : amount < 0 ? "-" : "";
  return `${sign}${formatINR(Math.abs(amount))}`;
}

/**
 * Compact Rupee for chart axes: 1250000 -> "₹12.5L", 24000000 -> "₹2.4Cr"
 */
export function formatCompactINR(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";

  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(2)}Cr`;
  }
  if (abs >= 1_00_000) {
    return `${sign}₹${(abs / 1_00_000).toFixed(2)}L`;
  }
  if (abs >= 1_000) {
    return `${sign}₹${(abs / 1_000).toFixed(1)}k`;
  }
  return `${sign}₹${abs}`;
}

/**
 * Signed Percentage: 14.523 -> "+14.52%", -2.1 -> "-2.10%"
 */
export function formatSignedPercent(value: number, decimals = 2): string {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${Math.abs(value).toFixed(decimals)}%`;
}