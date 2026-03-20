'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Don't protect the login page
  if (pathname === '/admin/login') {
    return children;
  }

  if (!isAuthenticated) {
    router.replace('/admin/login');
    return null;
  }

  return children;
}
