import { RiskLevel } from '@/types';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function generateReportId(): string {
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `AJ-${new Date().getFullYear()}-${randomNum}`;
}

export function calculateRiskLevel(score: number): RiskLevel {
  if (score <= 3) return 'low';
  if (score <= 7) return 'medium';
  return 'high';
}

export function estimateReadTime(content: string): number {
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / 200);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
