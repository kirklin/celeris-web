const UNITS = ["B", "KB", "MB", "GB"];

export function formatFileSize(bytes: number): string {
  const unit = bytes > 0 ? Math.min(Math.floor(Math.log2(bytes) / 10), UNITS.length - 1) : 0;
  const value = bytes / 1024 ** unit;
  return `${Number(value.toFixed(value < 10 && unit ? 1 : 0))} ${UNITS[unit]}`;
}
