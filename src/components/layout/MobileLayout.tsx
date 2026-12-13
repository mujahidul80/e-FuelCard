'use client';

import { ReactNode } from 'react';
import Header from './Header';

export default function MobileLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container animate-in">
      <Header />
      <main style={{ flex: 1, paddingBottom: '2rem' }}>
        {children}
      </main>
      <footer
        style={{
          textAlign: 'center',
          padding: '1rem 0 0.5rem',
          borderTop: '1px solid var(--border)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
        }}
      >
        © 2026{' '}
        <a
          href="https://github.com/mujahidul80"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}
        >
          Md Mujahidul Islam
        </a>{' '}
        • e-FuelCard
      </footer>
    </div>
  );
}
