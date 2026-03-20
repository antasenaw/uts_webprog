export type ArticleCategory = 'pinjol' | 'judol' | 'keamanan';
export type ReportType = 'link' | 'nomor' | 'akun' | 'aplikasi';
export type ReportCategory = 'pinjol' | 'judol' | 'penipuan_lain';
export type ReportStatus = 'pending' | 'verified' | 'rejected' | 'published';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Article {
  id: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  date: string;
  thumbnailColor: string;
  author: string;
  readTime: number;
}

export interface Report {
  id: string;
  reporterName: string;
  contact: string;
  isAnonymous: boolean;
  reportType: ReportType;
  category: ReportCategory;
  targetValue: string;
  description: string;
  evidenceFile?: string;
  status: ReportStatus;
  createdAt: string;
  rejectionReason?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  category: 'pinjol' | 'judol';
  weight: number;
  options: Array<{ label: string; score: number }>;
}

export interface QuizAnswer {
  questionId: string;
  score: number;
}

export interface RiskResult {
  name: string;
  age: number;
  score: number;
  maxScore: number;
  level: RiskLevel;
  recommendations: string[];
}

export interface AdminUser {
  email: string;
  name: string;
}

export interface SimulationResult {
  principal: number;
  totalInterest: number;
  totalPenalty: number;
  totalPayment: number;
  monthlyInstallment: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
