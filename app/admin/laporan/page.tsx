'use client';

import { useState, useMemo } from 'react';
import { useReports } from '@/context/ReportContext';
import { useToast } from '@/context/ToastContext';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Report, ReportStatus } from '@/types';

const ITEMS_PER_PAGE = 10;

export default function AdminReportsPage() {
  const { reports, updateReportStatus } = useReports();
  const { addToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReportStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [actionTarget, setActionTarget] = useState<{ id: string; action: string } | null>(null);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.reporterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.targetValue.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || report.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [reports, searchQuery, statusFilter, categoryFilter]);

  const totalPages = Math.ceil(filteredReports.length / ITEMS_PER_PAGE);
  const paginatedReports = useMemo(() => {
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredReports.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredReports, currentPage]);

  const handleUpdateStatus = (reportId: string, newStatus: ReportStatus, reason?: string) => {
    const report = reports.find((r) => r.id === reportId);
    if (!report) return;

    updateReportStatus(reportId, newStatus, reason);

    const statusLabels: Record<ReportStatus, string> = {
      pending: 'Pending',
      verified: 'Diverifikasi',
      rejected: 'Ditolak',
      published: 'Dipublikasikan',
    };

    addToast(`Laporan ${statusLabels[newStatus]}`, 'success');
    setIsRejectModalOpen(false);
    setRejectionReason('');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-main">Manajemen Laporan</h1>
        <p className="text-text-soft mt-1">Kelola dan verifikasi semua laporan dari pengguna</p>
      </div>

      {/* Search & Filters */}
      <Card>
        <div className="space-y-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-soft" />
            <input
              type="text"
              placeholder="Cari ID laporan, nama pelapor, atau target..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as ReportStatus | 'all');
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Semua Status</option>
                <option value="pending">Pending</option>
                <option value="verified">Diverifikasi</option>
                <option value="rejected">Ditolak</option>
                <option value="published">Dipublikasikan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Kategori</label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Semua Kategori</option>
                <option value="pinjol">Pinjol</option>
                <option value="judol">Judol</option>
                <option value="aplikasi">Aplikasi</option>
                <option value="website">Website</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Reports Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-text-main">ID</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Pelapor</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Target</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Tipe</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Kategori</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paginatedReports.length > 0 ? (
                paginatedReports.map((report) => (
                  <tr key={report.id} className="border-b border-border hover:bg-muted">
                    <td className="py-3 px-2 text-text-soft font-mono text-xs">{report.id}</td>
                    <td className="py-3 px-2 text-text-main">{report.isAnonymous ? 'Anonim' : report.reporterName}</td>
                    <td className="py-3 px-2 text-text-main truncate max-w-xs">{report.targetValue}</td>
                    <td className="py-3 px-2 text-text-main capitalize text-xs">{report.reportType}</td>
                    <td className="py-3 px-2 text-text-main capitalize text-xs">{report.category}</td>
                    <td className="py-3 px-2">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-3 px-2 space-x-2 flex">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedReport(report)}
                        className="text-primary"
                      >
                        Detail
                      </Button>
                      {report.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => handleUpdateStatus(report.id, 'verified')}
                          >
                            Verifikasi
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => {
                              setActionTarget({ id: report.id, action: 'reject' });
                              setIsRejectModalOpen(true);
                            }}
                          >
                            Tolak
                          </Button>
                        </>
                      )}
                      {report.status === 'verified' && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleUpdateStatus(report.id, 'published')}
                        >
                          Publikasikan
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-text-soft">
                    Tidak ada laporan yang sesuai
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-text-soft">
              Halaman {currentPage} dari {totalPages}
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={18} />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Detail Modal */}
      <Modal isOpen={!!selectedReport} onClose={() => setSelectedReport(null)} title="Detail Laporan">
        {selectedReport && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-text-soft">ID Laporan</p>
              <p className="text-text-main font-mono font-semibold">{selectedReport.id}</p>
            </div>

            <div>
              <p className="text-sm text-text-soft">Pelapor</p>
              <p className="text-text-main">
                {selectedReport.isAnonymous ? 'Anonim' : selectedReport.reporterName}
              </p>
            </div>

            {!selectedReport.isAnonymous && (
              <div>
                <p className="text-sm text-text-soft">Kontak</p>
                <p className="text-text-main">{selectedReport.contact}</p>
              </div>
            )}

            <div>
              <p className="text-sm text-text-soft">Jenis Laporan</p>
              <p className="text-text-main capitalize">{selectedReport.reportType}</p>
            </div>

            <div>
              <p className="text-sm text-text-soft">Kategori</p>
              <p className="text-text-main capitalize">{selectedReport.category}</p>
            </div>

            <div>
              <p className="text-sm text-text-soft">Target</p>
              <p className="text-text-main wrap-break-word">{selectedReport.targetValue}</p>
            </div>

            <div>
              <p className="text-sm text-text-soft">Deskripsi</p>
              <p className="text-text-main wrap-break-word">{selectedReport.description}</p>
            </div>

            <div>
              <p className="text-sm text-text-soft">Status</p>
              <Badge status={selectedReport.status} />
            </div>

            {selectedReport.rejectionReason && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm text-red-800">
                  <span className="font-semibold">Alasan Penolakan: </span>
                  {selectedReport.rejectionReason}
                </p>
              </div>
            )}

            <div>
              <p className="text-sm text-text-soft">Tanggal Laporan</p>
              <p className="text-text-main">{new Date(selectedReport.createdAt).toLocaleString('id-ID')}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Rejection Reason Modal */}
      <Modal
        isOpen={isRejectModalOpen}
        onClose={() => {
          setIsRejectModalOpen(false);
          setRejectionReason('');
        }}
        title="Alasan Penolakan"
      >
        <div className="space-y-4">
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Jelaskan mengapa laporan ini ditolak..."
            className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={4}
          />
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => {
                setIsRejectModalOpen(false);
                setRejectionReason('');
              }}
            >
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (actionTarget) {
                  handleUpdateStatus(actionTarget.id, 'rejected', rejectionReason);
                }
              }}
            >
              Tolak Laporan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
