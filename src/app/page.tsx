'use client';

import MobileLayout from '@/components/layout/MobileLayout';
import LoginView from '@/components/auth/LoginView';
import { QrCode, ShieldCheck, MapPin } from 'lucide-react';

export default function Home() {
  const highlights = [
    { icon: QrCode, label: 'QR ই-কার্ড' },
    { icon: ShieldCheck, label: 'NID ভেরিফাইড' },
    { icon: MapPin, label: 'পাম্প ম্যাপ' },
  ];

  return (
    <MobileLayout>
      <div className="animate-in" style={{ textAlign: 'center', marginTop: '0.75rem', marginBottom: '1.5rem' }}>
        <div className="pill" style={{ marginBottom: '0.9rem' }}>
          🇧🇩 ডিজিটাল জ্বালানী বরাদ্দ সিস্টেম
        </div>
        <h2
          style={{
            fontSize: '1.85rem',
            fontWeight: '800',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            marginBottom: '0.65rem',
            background: 'linear-gradient(135deg, #f8fafc 30%, #10b981 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          লাইন নেই, কাগজ নেই, ভোগান্তি নেই
        </h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', maxWidth: '330px', margin: '0 auto 1.25rem', lineHeight: 1.55 }}>
          ঘরে বসেই আপনার ফুয়েল কার্ডের আবেদন করুন এবং QR কোড দিয়ে অনুমোদিত পাম্প থেকে তেল সংগ্রহ করুন।
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.4rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--surface-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                }}
              >
                <Icon size={13} color="var(--primary)" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <LoginView />
    </MobileLayout>
  );
}
