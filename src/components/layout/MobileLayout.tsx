'use client';

import { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, CreditCard, FilePlus2, LogOut } from 'lucide-react';
import Header from './Header';

export default function MobileLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const showNav = pathname !== '/';

  const navItems = [
    { href: '/dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { href: '/card', label: 'ই-কার্ড', icon: CreditCard },
    { href: '/apply', label: 'আবেদন', icon: FilePlus2 },
    { href: '/', label: 'লগআউট', icon: LogOut },
  ];

  return (
    <div className="container animate-in">
      <Header />
      <main style={{ flex: 1, paddingBottom: showNav ? '5.25rem' : '1.5rem' }}>
        {children}
      </main>

      {showNav && (
        <nav
          className="glass"
          style={{
            position: 'fixed',
            bottom: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 2rem)',
            maxWidth: '444px',
            borderRadius: '1.25rem',
            padding: '0.45rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.25rem',
            zIndex: 100,
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                style={{
                  background: active ? 'var(--primary-light)' : 'transparent',
                  color: active ? 'var(--primary)' : 'var(--text-muted)',
                  border: active ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid transparent',
                  borderRadius: '0.9rem',
                  padding: '0.5rem 0.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.25rem',
                  cursor: 'pointer',
                  fontSize: '0.68rem',
                  fontWeight: active ? 700 : 500,
                  fontFamily: 'inherit',
                  transition: 'var(--transition)',
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      <footer
        style={{
          textAlign: 'center',
          padding: '0.9rem 0 0.25rem',
          marginBottom: showNav ? '4.5rem' : '0',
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
