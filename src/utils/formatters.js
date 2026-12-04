const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(num) {
  if (num === null || num === undefined) return '';
  return String(num).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

export function formatBDT(amount) {
  if (amount === null || amount === undefined) return '৳ ০';
  const formatted = Number(amount).toLocaleString('en-IN');
  return `৳ ${toBengaliNumber(formatted)}`;
}

export function formatTimer(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const pad = (n) => toBengaliNumber(String(n).padStart(2, '0'));
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}
