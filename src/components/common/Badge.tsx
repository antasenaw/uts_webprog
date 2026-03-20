import React from 'react';

type BadgeStatus = 'pending' | 'verified' | 'rejected' | 'published' | 'low' | 'medium' | 'high';

interface BadgeProps {
  status: BadgeStatus;
  label?: string;
}

const statusStyles: Record<BadgeStatus, { bg: string; text: string; label: string }> = {
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Tertunda' },
  verified: { bg: 'bg-green-100', text: 'text-green-800', label: 'Terverifikasi' },
  rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Ditolak' },
  published: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Dipublikasi' },
  low: { bg: 'bg-green-100', text: 'text-green-800', label: 'Risiko Rendah' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Risiko Sedang' },
  high: { bg: 'bg-red-100', text: 'text-red-800', label: 'Risiko Tinggi' },
};

export default function Badge({ status, label }: BadgeProps) {
  const style = statusStyles[status];
  const displayLabel = label || style.label;

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${style.bg} ${style.text}`}>
      {displayLabel}
    </span>
  );
}
