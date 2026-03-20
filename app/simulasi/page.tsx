'use client';

import { useState } from 'react';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import PinjolForm from '@/components/simulation/SimulationForm';
import SimulationResult from '@/components/simulation/SimulationResult';
import { formatRupiah } from '@/lib/utils';

export default function SimulasiPage() {
  const [tab, setTab] = useState<'pinjol' | 'judol'>('pinjol');
  const [pinjol, setPinjol] = useState({ principal: 0, interestRate: 0, penaltyPerMonth: 0, tenor: 1 });
  const [judol, setJudol] = useState({ modalPerSesi: 0, frekuensiPerBulan: 0, durasi: 0 });

  const pinjolResult = {
    principal: pinjol.principal,
    totalInterest: pinjol.principal * (pinjol.interestRate / 100) * pinjol.tenor,
    totalPenalty: pinjol.penaltyPerMonth * pinjol.tenor,
    totalPayment: pinjol.principal + pinjol.principal * (pinjol.interestRate / 100) * pinjol.tenor + pinjol.penaltyPerMonth * pinjol.tenor,
    monthlyInstallment: (pinjol.principal + pinjol.principal * (pinjol.interestRate / 100) * pinjol.tenor + pinjol.penaltyPerMonth * pinjol.tenor) / pinjol.tenor,
  };

  const judolResult = {
    totalPengeluaran: judol.modalPerSesi * judol.frekuensiPerBulan * judol.durasi,
    estimasiKerugian: judol.modalPerSesi * judol.frekuensiPerBulan * judol.durasi * 0.7,
    bulanKos: Math.floor((judol.modalPerSesi * judol.frekuensiPerBulan * judol.durasi) / 1500000),
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="bg-linear-to-r from-primary to-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Simulasi Keuangan</h1>
            <p className="text-xl text-slate-300">Lihat dampak finansial dari pinjol dan judi online</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="flex gap-4 mb-8">
            <Button variant={tab === 'pinjol' ? 'primary' : 'outline'} size="lg" onClick={() => setTab('pinjol')} className="flex-1">
              Simulasi Pinjol
            </Button>
            <Button variant={tab === 'judol' ? 'primary' : 'outline'} size="lg" onClick={() => setTab('judol')} className="flex-1">
              Simulasi Judi
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <h2 className="text-2xl font-bold mb-6">{tab === 'pinjol' ? 'Kalkulator Pinjol' : 'Kalkulator Judi'}</h2>
              {tab === 'pinjol' ? (
                <PinjolForm
                  principal={pinjol.principal}
                  onPrincipalChange={(v) => setPinjol({ ...pinjol, principal: v })}
                  interestRate={pinjol.interestRate}
                  onInterestRateChange={(v) => setPinjol({ ...pinjol, interestRate: v })}
                  penaltyPerMonth={pinjol.penaltyPerMonth}
                  onPenaltyPerMonthChange={(v) => setPinjol({ ...pinjol, penaltyPerMonth: v })}
                  tenor={pinjol.tenor}
                  onTenorChange={(v) => setPinjol({ ...pinjol, tenor: v })}
                />
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Modal per Sesi (Rp)</label>
                    <input type="number" value={judol.modalPerSesi} onChange={(e) => setJudol({ ...judol, modalPerSesi: Math.max(0, parseInt(e.target.value) || 0) })} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Frekuensi per Bulan</label>
                    <input type="number" value={judol.frekuensiPerBulan} onChange={(e) => setJudol({ ...judol, frekuensiPerBulan: Math.max(0, parseInt(e.target.value) || 0) })} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Durasi (Bulan)</label>
                    <input type="number" value={judol.durasi} onChange={(e) => setJudol({ ...judol, durasi: Math.max(0, parseInt(e.target.value) || 0) })} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>
              )}
            </Card>

            <div>
              <h2 className="text-2xl font-bold mb-6">Hasil Simulasi</h2>
              {tab === 'pinjol' ? (
                pinjol.principal > 0 && <SimulationResult {...pinjolResult} />
              ) : (
                <Card className="space-y-4">
                  {judol.modalPerSesi > 0 && (
                    <>
                      <div className="p-4 bg-red-50 rounded-lg">
                        <p className="text-sm text-text-soft">Total Pengeluaran</p>
                        <p className="text-2xl font-bold text-danger">{formatRupiah(judolResult.totalPengeluaran)}</p>
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg">
                        <p className="text-sm text-text-soft">Estimasi Kerugian (70%)</p>
                        <p className="text-2xl font-bold text-accent">{formatRupiah(judolResult.estimasiKerugian)}</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-text-soft">Setara dengan Gaji (~ Rp 1.5 juta)</p>
                        <p className="text-2xl font-bold text-primary">{judolResult.bulanKos} bulan</p>
                      </div>
                    </>
                  )}
              </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
