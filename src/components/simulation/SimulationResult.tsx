import { formatRupiah } from '@/lib/utils';
import CSSBarChart from '../admin/CSSBarChart';
import Card from '../common/Card';

interface SimulationResultProps {
  principal: number;
  totalInterest: number;
  totalPenalty: number;
  totalPayment: number;
  monthlyInstallment: number;
}

export default function SimulationResult({
  principal,
  totalInterest,
  totalPenalty,
  totalPayment,
  monthlyInstallment,
}: SimulationResultProps) {
  const warningNeeded = totalPayment > principal * 2;

  return (
    <div className="space-y-6">
      {/* Warning Banner */}
      {warningNeeded && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm font-semibold text-red-800">
            ⚠️ Perhatian: Total pembayaran melebihi 2x dari pokok pinjaman. Ini adalah tanda pinjaman sangat merugikan!
          </p>
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <p className="text-text-soft text-sm">Pokok Pinjaman</p>
          <p className="text-2xl font-bold text-text-main mt-1">{formatRupiah(principal)}</p>
        </Card>
        <Card>
          <p className="text-text-soft text-sm">Total Bunga</p>
          <p className="text-2xl font-bold text-text-main mt-1">{formatRupiah(totalInterest)}</p>
        </Card>
        <Card>
          <p className="text-text-soft text-sm">Total Denda</p>
          <p className="text-2xl font-bold text-text-main mt-1">{formatRupiah(totalPenalty)}</p>
        </Card>
        <Card className="border-2 border-danger bg-red-50">
          <p className="text-text-soft text-sm font-semibold">Total Pembayaran</p>
          <p className="text-2xl font-bold text-danger mt-1">{formatRupiah(totalPayment)}</p>
        </Card>
      </div>

      {/* Monthly Installment */}
      <Card className="bg-blue-50">
        <p className="text-text-soft text-sm">Cicilan per Bulan</p>
        <p className="text-3xl font-bold text-primary mt-2">{formatRupiah(monthlyInstallment)}</p>
      </Card>

      {/* Bar Chart */}
      <Card>
        <CSSBarChart
          title="Komposisi Pembayaran"
          data={[
            { label: 'Pokok', value: principal, color: 'green' },
            { label: 'Bunga', value: totalInterest, color: 'amber' },
            { label: 'Denda', value: totalPenalty, color: 'red' },
          ]}
          showValues={true}
          variant="vertical"
        />
      </Card>
    </div>
  );
}
