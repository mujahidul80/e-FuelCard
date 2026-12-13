'use client';

import { useState } from 'react';
import { MOCK_USER, APPLICATION_STATUS } from '@/lib/constants';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  CreditCard,
  FilePlus2,
  Activity,
  Fuel,
  ArrowUpRight,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardOverview() {
  const [status] = useState(MOCK_USER.status);
  const router = useRouter();

  const quotaPercent = Math.min(100, Math.round((MOCK_USER.balance / MOCK_USER.maxLimit) * 100));

  const steps = [
    { id: APPLICATION_STATUS.SUBMITTED, label: 'জমা', icon: <Clock size={14} /> },
    { id: APPLICATION_STATUS.VERIFYING, label: 'যাচাই', icon: <ShieldCheck size={14} /> },
    { id: APPLICATION_STATUS.APPROVED, label: 'অনুমোদন', icon: <CheckCircle2 size={14} /> },
    { id: APPLICATION_STATUS.ISSUED, label: 'ইস্যু', icon: <CreditCard size={14} /> },
  ];

  const transactions = [
    { id: 1, station: 'Trust Filling Station', date: 'Mar 27, 2026 • 10:30 AM', fuel: 'Octane', amount: '- 10.0 L' },
    { id: 2, station: 'Meghna Petroleum Hub', date: 'Mar 24, 2026 • 04:15 PM', fuel: 'Octane', amount: '- 5.0 L' },
  ];

  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* Hero Quota Card */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.22), rgba(6, 182, 212, 0.14) 55%, rgba(15, 23, 42, 0.95))',
          borderColor: 'rgba(16, 185, 129, 0.38)',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.1rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Active Fuel Quota
            </p>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '0.2rem' }}>
              স্বাগতম, {MOCK_USER.name}
            </h2>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{MOCK_USER.vehicleNo}</p>
          </div>
          <button
            onClick={() => router.push('/card')}
            className="pill"
            style={{ cursor: 'pointer', padding: '0.38rem 0.75rem' }}
          >
            <span>ই-কার্ড</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.6rem' }}>
          <div>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {MOCK_USER.balance}
            </span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginLeft: '0.35rem', fontWeight: 600 }}>
              / {MOCK_USER.maxLimit} Liters
            </span>
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>{quotaPercent}% বাকি</span>
        </div>

        <div
          style={{
            height: '8px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(15, 23, 42, 0.75)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              width: `${quotaPercent}%`,
              height: '100%',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
              transition: 'width 0.5s ease',
            }}
          />
        </div>
      </div>

      {/* Application Tracking */}
      <div className="card">
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={17} color="var(--primary)" /> আবেদনের বর্তমান অবস্থা
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              top: '13px',
              left: '10%',
              right: '10%',
              height: '2px',
              background: 'var(--border)',
              zIndex: 0,
            }}
          />
          {steps.map((step, idx) => {
            const isActive = steps.findIndex((s) => s.id === status) >= idx;
            return (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 1,
                  gap: '0.45rem',
                  flex: 1,
                }}
              >
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: isActive ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--surface-solid)',
                    border: `2px solid ${isActive ? 'var(--primary)' : 'var(--border)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isActive ? '#031510' : 'var(--text-muted)',
                    boxShadow: isActive ? '0 0 12px rgba(16, 185, 129, 0.4)' : 'none',
                  }}
                >
                  {isActive ? <CheckCircle2 size={15} /> : step.icon}
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bento Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
        <div
          className="card card-interactive"
          style={{ padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
          onClick={() => router.push('/card')}
        >
          <div
            style={{
              background: 'var(--primary-light)',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CreditCard size={19} color="var(--primary)" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>ডিজিটাল ই-কার্ড</h4>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>QR কোড স্ক্যান ও শেয়ার</p>
          </div>
        </div>

        <div
          className="card card-interactive"
          style={{ padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
          onClick={() => router.push('/apply')}
        >
          <div
            style={{
              background: 'rgba(6, 182, 212, 0.14)',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FilePlus2 size={19} color="var(--secondary)" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>নতুন আবেদন</h4>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>নতুন গাড়ি / কোটা আপডেট</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>সাম্প্রতিক লেনদেন</h3>
          <span style={{ fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 600 }}>শেষ ২টি</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {transactions.map((tx, idx) => (
            <div
              key={tx.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                paddingBottom: idx === 0 ? '0.75rem' : '0',
                borderBottom: idx === 0 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div
                style={{
                  background: 'var(--surface-elevated)',
                  padding: '9px',
                  borderRadius: '10px',
                  border: '1px solid var(--border)',
                }}
              >
                <Fuel size={18} color="var(--primary)" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{tx.station}</p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {tx.date} • {tx.fuel}
                </p>
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--error)' }}>{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
