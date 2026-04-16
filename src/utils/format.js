export function formatCurrency(value) {
  if (value === null || value === undefined) return '₹0';
  const abs = Math.abs(value);
  if (abs >= 1e7) return `₹${(value / 1e7).toFixed(2)}Cr`;
  if (abs >= 1e5) return `₹${(value / 1e5).toFixed(2)}L`;
  return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatNumber(value) {
  if (value === null || value === undefined) return '0';
  if (Math.abs(value) < 1e-6) return value.toExponential(4);
  return value.toLocaleString('en-IN', { maximumSignificantDigits: 6 });
}
