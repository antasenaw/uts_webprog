'use client';

import React, { useState } from 'react';
import { ReportType, ReportCategory } from '@/types';
import Button from '../common/Button';

export interface ReportFormData {
  reporterName: string;
  contact: string;
  isAnonymous: boolean;
  reportType: ReportType;
  category: ReportCategory;
  targetValue: string;
  description: string;
  evidenceFile?: string;
}

interface ReportFormProps {
  onSubmit: (data: ReportFormData) => void;
  isSubmitting?: boolean;
}

const reportTypePlaceholders: Record<ReportType, string> = {
  link: 'https://contoh-pinjol-ilegal.com',
  nomor: '08xx-xxxx-xxxx',
  akun: '@nama_akun_mencurigakan',
  aplikasi: 'Nama Aplikasi / nama-file.apk',
};

export default function ReportForm({ onSubmit, isSubmitting = false }: ReportFormProps) {
  const [formData, setFormData] = useState<ReportFormData>({
    reporterName: '',
    contact: '',
    isAnonymous: false,
    reportType: 'link',
    category: 'pinjol',
    targetValue: '',
    description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.isAnonymous && !formData.reporterName.trim()) {
      newErrors.reporterName = 'Nama lapor harus diisi';
    }

    if (!formData.isAnonymous && !formData.contact.trim()) {
      newErrors.contact = 'Kontak harus diisi';
    }

    if (formData.contact && !formData.isAnonymous) {
      if (!formData.contact.includes('@') && !formData.contact.startsWith('08')) {
        newErrors.contact = 'Kontak harus berupa email atau nomor WhatsApp';
      }
    }

    if (!formData.targetValue.trim()) {
      newErrors.targetValue = 'Target laporan harus diisi';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Deskripsi harus diisi';
    }

    if (formData.description.length > 1000) {
      newErrors.description = 'Deskripsi maksimal 1000 karakter';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setPreviewImage(event.target?.result as string);
        };
        reader.readAsDataURL(file);
        setFormData({ ...formData, evidenceFile: file.name });
      } else if (file.type === 'application/pdf') {
        setFormData({ ...formData, evidenceFile: file.name });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Anonymous Toggle */}
      <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
        <input
          type="checkbox"
          id="anonymous"
          checked={formData.isAnonymous}
          onChange={(e) => {
            setFormData({
              ...formData,
              isAnonymous: e.target.checked,
              reporterName: e.target.checked ? '' : formData.reporterName,
              contact: e.target.checked ? '' : formData.contact,
            });
            setErrors({});
          }}
          className="w-4 h-4 rounded border-border focus:ring-2 focus:ring-primary cursor-pointer"
        />
        <label htmlFor="anonymous" className="font-medium text-text-main cursor-pointer">
          Lapor secara Anonim
        </label>
      </div>

      {/* Reporter Name */}
      {!formData.isAnonymous && (
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Nama Pelapor
          </label>
          <input
            type="text"
            value={formData.reporterName}
            onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
            placeholder="Nama Anda"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.reporterName ? 'border-red-500' : 'border-border'
            }`}
          />
          {errors.reporterName && (
            <p className="text-red-600 text-sm mt-1">{errors.reporterName}</p>
          )}
        </div>
      )}

      {/* Contact */}
      {!formData.isAnonymous && (
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Kontak (Email atau WhatsApp)
          </label>
          <input
            type="text"
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            placeholder="email@example.com atau 08xx-xxxx-xxxx"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.contact ? 'border-red-500' : 'border-border'
            }`}
          />
          {errors.contact && (
            <p className="text-red-600 text-sm mt-1">{errors.contact}</p>
          )}
        </div>
      )}

      {/* Report Type */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-3">
          Jenis Target Laporan
        </label>
        <div className="space-y-2">
          {['link', 'nomor', 'akun', 'aplikasi'].map((type) => (
            <label key={type} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="reportType"
                value={type}
                checked={formData.reportType === type}
                onChange={(e) => setFormData({ ...formData, reportType: e.target.value as ReportType })}
                className="w-4 h-4 border-border focus:ring-2 focus:ring-primary"
              />
              <span className="text-text-main font-medium capitalize">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-3">
          Kategori Laporan
        </label>
        <div className="space-y-2">
          {['pinjol', 'judol', 'penipuan_lain'].map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={formData.category === cat}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ReportCategory })}
                className="w-4 h-4 border-border focus:ring-2 focus:ring-primary"
              />
              <span className="text-text-main font-medium">
                {cat === 'pinjol' ? 'Pinjol Ilegal' : cat === 'judol' ? 'Judi Online' : 'Penipuan Lain'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Target Value */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Target Laporan ({formData.reportType})
        </label>
        <input
          type="text"
          value={formData.targetValue}
          onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
          placeholder={reportTypePlaceholders[formData.reportType]}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
            errors.targetValue ? 'border-red-500' : 'border-border'
          }`}
        />
        {errors.targetValue && (
          <p className="text-red-600 text-sm mt-1">{errors.targetValue}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Deskripsi Laporan
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Jelaskan detail tentang apa yang Anda laporkan..."
          rows={5}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
            errors.description ? 'border-red-500' : 'border-border'
          }`}
        />
        <div className="flex justify-between mt-1">
          <p className="text-text-soft text-sm">
            {formData.description.length}/1000 karakter
          </p>
          {errors.description && (
            <p className="text-red-600 text-sm">{errors.description}</p>
          )}
        </div>
      </div>

      {/* File Upload */}
      <div>
        <label className="block text-sm font-medium text-text-main mb-2">
          Bukti Pendukung (Opsional)
        </label>
        <label className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted transition-colors">
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="text-center">
            <p className="text-text-main font-medium">Upload gambar atau PDF</p>
            <p className="text-text-soft text-sm">Klik untuk memilih file</p>
          </div>
        </label>

        {/* Preview */}
        {previewImage && (
          <div
            className="mt-4 max-h-48 rounded-lg bg-cover bg-center border border-border"
            style={{ backgroundImage: `url(${previewImage})`, height: '200px' }}
            role="img"
            aria-label="Preview"
          />
        )}

        {formData.evidenceFile && !previewImage && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-text-main">📄 {formData.evidenceFile}</p>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <Button variant="primary" size="lg" type="submit" isLoading={isSubmitting} className="w-full">
        {isSubmitting ? 'Mengirim Laporan...' : 'Kirim Laporan'}
      </Button>
    </form>
  );
}
