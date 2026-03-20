'use client';

import React from 'react';

interface PinjolFormProps {
  principal: number;
  onPrincipalChange: (value: number) => void;
  interestRate: number;
  onInterestRateChange: (value: number) => void;
  penaltyPerMonth: number;
  onPenaltyPerMonthChange: (value: number) => void;
  tenor: number;
  onTenorChange: (value: number) => void;
}

export default function PinjolForm({
  principal,
  onPrincipalChange,
  interestRate,
  onInterestRateChange,
  penaltyPerMonth,
  onPenaltyPerMonthChange,
  tenor,
  onTenorChange,
}: PinjolFormProps) {
  return (
    <div className="space-y-6">
      {/* Principal */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Pokok Pinjaman (Rp)
        </label>
        <input
          type="number"
          value={principal}
          onChange={(e) => onPrincipalChange(Math.max(0, parseInt(e.target.value) || 0))}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="0"
          min="0"
        />
        <p className="text-xs text-text-soft mt-1">Jumlah uang yang dipinjam</p>
      </div>

      {/* Interest Rate */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Bunga per Bulan (%)
        </label>
        <input
          type="number"
          value={interestRate}
          onChange={(e) => onInterestRateChange(Math.max(0, parseFloat(e.target.value) || 0))}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="0"
          min="0"
          step="0.1"
        />
        <p className="text-xs text-text-soft mt-1">Persentase bunga yang dikenakan per bulan</p>
      </div>

      {/* Penalty */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Denda per Bulan (Rp)
        </label>
        <input
          type="number"
          value={penaltyPerMonth}
          onChange={(e) => onPenaltyPerMonthChange(Math.max(0, parseInt(e.target.value) || 0))}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="0"
          min="0"
        />
        <p className="text-xs text-text-soft mt-1">Denda tambahan jika terlambat bayar</p>
      </div>

      {/* Tenor */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Tenor Pinjaman (Bulan)
        </label>
        <input
          type="number"
          value={tenor}
          onChange={(e) => onTenorChange(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="1"
          min="1"
        />
        <p className="text-xs text-text-soft mt-1">Jangka waktu pembayaran pinjaman</p>
      </div>
    </div>
  );
}
