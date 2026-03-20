'use client';

import React, { createContext, useContext, useState } from 'react';
import { Report, ReportStatus } from '@/types';
import { reports as mockReports } from '@/data/mockData';

interface ReportContextType {
  reports: Report[];
  addReport: (report: Omit<Report, 'id' | 'status' | 'createdAt'>) => void;
  updateReportStatus: (id: string, status: ReportStatus, rejectionReason?: string) => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

function generateReportId(): string {
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `AJ-${new Date().getFullYear()}-${randomNum}`;
}

export function ReportProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<Report[]>(mockReports);

  const addReport = (report: Omit<Report, 'id' | 'status' | 'createdAt'>) => {
    const newReport: Report = {
      ...report,
      id: generateReportId(),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setReports((prev) => [newReport, ...prev]);
  };

  const updateReportStatus = (id: string, status: ReportStatus, rejectionReason?: string) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id
          ? { ...report, status, ...(rejectionReason && { rejectionReason }) }
          : report
      )
    );
  };

  return (
    <ReportContext.Provider value={{ reports, addReport, updateReportStatus }}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReports() {
  const context = useContext(ReportContext);
  if (context === undefined) {
    throw new Error('useReports must be used within a ReportProvider');
  }
  return context;
}
