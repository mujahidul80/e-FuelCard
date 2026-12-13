'use client';

import { Fuel, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.5rem 0 1rem',
        marginBottom: '0.5rem',
      }}
    >
      <div
        onClick={() => router.push('/')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#031510',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <Fuel size={22} strokeWidth={2.4} />
        </div>
        <div>
          <h1
            style={{
              fontSize: '1.2rem',
              fontWeight: '800',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              lineHeight: 1.15,
            }}
          >
            e-Fuel<span style={{ color: 'var(--primary)' }}>Card</span>
          </h1>
          <p
            style={{
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              fontWeight: '600',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Smart GovTech • BD
          </p>
        </div>
      </div>

      <div className="pill">
        <ShieldCheck size={14} />
        <span>Verified Portal</span>
      </div>
    </header>
  );
}
