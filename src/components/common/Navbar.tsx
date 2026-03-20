'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Menu, X } from 'lucide-react';
import Button from './Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/edukasi', label: 'Edukasi' },
    { href: '/deteksi-risiko', label: 'Deteksi Risiko' },
    { href: '/simulasi', label: 'Simulasi' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-200 ${
        hasScrolled
          ? 'bg-muted/95 backdrop-blur shadow-md'
          : 'bg-muted'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <ShieldCheck size={28} className="text-primary" />
            <span className="text-xl font-bold text-primary">AntiJerat</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive(link.href)
                    ? 'text-primary font-semibold'
                    : 'text-text-main hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() => {
                const element = document.getElementById('tentang');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-text-main hover:text-primary transition-colors"
            >
              Tentang Kami
            </button>

            <Link href="/lapor">
              <Button variant="danger" size="sm">
                Lapor Sekarang
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-3 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? 'text-primary font-semibold bg-blue-50'
                    : 'text-text-main hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() => {
                const element = document.getElementById('tentang');
                element?.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-text-main hover:bg-muted transition-colors"
            >
              Tentang Kami
            </button>

            <Link href="/lapor" className="block" onClick={() => setIsOpen(false)}>
              <Button variant="danger" size="sm" className="w-full">
                Lapor Sekarang
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
