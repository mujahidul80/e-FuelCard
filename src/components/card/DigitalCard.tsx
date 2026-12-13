'use client';

import { useState } from 'react';
import { MOCK_USER } from '@/lib/constants';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, Share2, ShieldCheck, Activity, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DigitalCard() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(MOCK_USER.cardNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'e-FuelCard Digital Pass',
          text: `e-FuelCard No: ${MOCK_USER.cardNo}`,
        });
      } catch {
        handleCopy();
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="animate-in">
      <div
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}
      >
        <button
          onClick={() => router.push('/dashboard')}
          className="btn btn-secondary"
          style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem' }}
        >
          <ArrowLeft size={15} /> ড্যাশবোর্ড
        </button>
        <span className="pill">
          <ShieldCheck size={13} /> ACTIVE PASS
        </span>
      </div>

      {/* Holographic Carbon e-Card */}
      <div
        className="card"
        style={{
          background:
            'linear-gradient(150deg, #064e3b 0%, #0f172a 48%, #0c4a6e 100%)',
          borderColor: 'rgba(16, 185, 129, 0.45)',
          boxShadow: 'var(--shadow-glow)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.35), transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', fontWeight: 700 }}>
              Digital Fuel Pass
            </p>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }}>Government of Bangladesh</h2>
          </div>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Government_Seal_of_Bangladesh.svg/1024px-Government_Seal_of_Bangladesh.svg.png"
            alt="Gov Seal"
            style={{ width: '38px', height: '38px', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))' }}
          />
        </div>

        {/* Crisp QR Container */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.85rem',
            color: '#0f172a',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <QRCodeSVG
            value={`FUELCARD:${MOCK_USER.cardNo}:${MOCK_USER.nid}`}
            size={172}
            level="H"
            includeMargin={true}
          />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.08rem', fontWeight: 800, letterSpacing: '0.1em' }}>{MOCK_USER.cardNo}</p>
            <p style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 600, marginTop: '0.15rem' }}>
              SCAN AT AUTHORIZED PUMP
            </p>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
          <div>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Card Holder</p>
            <p style={{ fontSize: '0.86rem', fontWeight: 700, marginTop: '0.15rem' }}>{MOCK_USER.name}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Expiry Date</p>
            <p style={{ fontSize: '0.86rem', fontWeight: 700, marginTop: '0.15rem' }}>{MOCK_USER.expiryDate}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Vehicle No</p>
            <p style={{ fontSize: '0.86rem', fontWeight: 700, marginTop: '0.15rem' }}>{MOCK_USER.vehicleNo}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Monthly Quota</p>
            <p style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--primary)', marginTop: '0.15rem' }}>
              {MOCK_USER.balance}L / {MOCK_USER.maxLimit}L
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginTop: '1.1rem' }}>
        <button className="btn btn-secondary" onClick={handleCopy}>
          {copied ? <Check size={17} color="var(--primary)" /> : <Copy size={17} />}
          <span>{copied ? 'কপি হয়েছে!' : 'কার্ড নম্বর কপি'}</span>
        </button>
        <button className="btn btn-primary" onClick={handleShare}>
          <Share2 size={17} />
          <span>কার্ড শেয়ার</span>
        </button>
      </div>

      <div
        className="card"
        style={{
          marginTop: '1.1rem',
          background: 'var(--primary-light)',
          borderColor: 'rgba(16, 185, 129, 0.3)',
          display: 'flex',
          gap: '0.85rem',
          alignItems: 'center',
          padding: '1rem',
        }}
      >
        <Activity size={22} color="var(--primary)" style={{ flexShrink: 0 }} />
        <div>
          <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary)' }}>সুরক্ষা নির্দেশনা</p>
          <p style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.45 }}>
            আপনার QR কোডটি কারো সাথে শেয়ার করবেন না। শুধুমাত্র অনুমোদিত ফুয়েল পাম্পে স্ক্যান করুন।
          </p>
        </div>
      </div>
    </div>
  );
}
