'use client';

import { useMemo } from 'react';
import { useReports } from '@/context/ReportContext';
import StatsCard from '@/components/admin/StatsCard';
import CSSBarChart from '@/components/admin/CSSBarChart';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import { BarChart3, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const { reports } = useReports();

  const stats = useMemo(() => {
    const total = reports.length;
    const pending = reports.filter((r) => r.status === 'pending').length;
    const verified = reports.filter((r) => r.status === 'verified').length;
    const published = reports.filter((r) => r.status === 'published').length;

    return { total, pending, verified, published };
  }, [reports]);

  // Category distribution for chart
  const categoryData = useMemo(() => {
    const distribution: Record<string, number> = {
      pinjol: 0,
      judol: 0,
      aplikasi: 0,
      website: 0,
    };
    reports.forEach((r) => {
      distribution[r.category]++;
    });
    return [
      { label: 'Pinjol', value: distribution.pinjol, color: 'red' },
      { label: 'Judol', value: distribution.judol, color: 'amber' },
      { label: 'Aplikasi', value: distribution.aplikasi, color: 'blue' },
      { label: 'Website', value: distribution.website, color: 'green' },
    ];
  }, [reports]);

  // Status distribution for chart
  const statusData = useMemo(() => {
    const distribution: Record<string, number> = {
      pending: 0,
      verified: 0,
      rejected: 0,
      published: 0,
    };
    reports.forEach((r) => {
      distribution[r.status]++;
    });
    return [
      { label: 'Pending', value: distribution.pending, color: 'amber' },
      { label: 'Verified', value: distribution.verified, color: 'blue' },
      { label: 'Rejected', value: distribution.rejected, color: 'red' },
      { label: 'Published', value: distribution.published, color: 'green' },
    ];
  }, [reports]);

  const recentReports = useMemo(() => {
    return [...reports].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  }, [reports]);

  const maxChartValue = Math.max(
    Math.max(...categoryData.map((d) => d.value)),
    Math.max(...statusData.map((d) => d.value)),
    1
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-main">Dashboard</h1>
        <p className="text-text-soft mt-1">Ringkasan aktivitas dan laporan terbaru</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={<FileText size={24} />} label="Total Laporan" value={stats.total} color="blue" />
        <StatsCard icon={<AlertCircle size={24} />} label="Pending Review" value={stats.pending} color="amber" />
        <StatsCard icon={<CheckCircle size={24} />} label="Verified" value={stats.verified} color="green" />
        <StatsCard icon={<BarChart3 size={24} />} label="Published" value={stats.published} color="amber" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CSSBarChart title="Distribusi Kategori" data={categoryData} maxValue={maxChartValue} variant="vertical" showValues />

        <CSSBarChart title="Distribusi Status" data={statusData} maxValue={maxChartValue} variant="vertical" showValues />
      </div>

      {/* Recent Reports Table */}
      <Card>
        <h3 className="text-lg font-semibold text-text-main mb-4">Laporan Terbaru</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-text-main">ID</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Pelapor</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Tipe</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Kategori</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.length > 0 ? (
                recentReports.map((report) => (
                  <tr key={report.id} className="border-b border-border hover:bg-muted">
                    <td className="py-3 px-2 text-text-soft font-mono text-xs">{report.id}</td>
                    <td className="py-3 px-2 text-text-main">{report.isAnonymous ? 'Anonim' : report.reporterName}</td>
                    <td className="py-3 px-2 text-text-main capitalize">{report.reportType}</td>
                    <td className="py-3 px-2 text-text-main capitalize">{report.category}</td>
                    <td className="py-3 px-2">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-3 px-2 text-text-soft text-xs">{new Date(report.createdAt).toLocaleDateString('id-ID')}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-text-soft">
                    Belum ada laporan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
