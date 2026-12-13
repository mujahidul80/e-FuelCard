'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Smartphone, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function LoginView() {
  const [nid, setNid] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const router = useRouter();

  const handleSendOtp = () => {
    if (nid.length >= 10) setStep(2);
  };

  const handleLogin = () => {
    if (otp === '1234') {
      router.push('/dashboard');
    }
  };

  const handleDemoFill = () => {
    if (step === 1) {
      setNid('1990261600123');
    } else {
      setOtp('1234');
    }
  };

  return (
    <div className="card animate-in" style={{ position: 'relative', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>
            {step === 1 ? 'নাগরিক লগইন' : 'OTP ভেরিফিকেশন'}
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            {step === 1 ? 'আপনার এনআইডি বা মোবাইল নম্বর দিন' : 'মোবাইলে পাঠানো ৪ সংখ্যার কোড লিখুন'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDemoFill}
          className="pill"
          style={{ cursor: 'pointer', background: 'rgba(6, 182, 212, 0.14)', color: 'var(--secondary)', borderColor: 'rgba(6, 182, 212, 0.3)' }}
        >
          <Sparkles size={12} />
          <span>Demo Fill</span>
        </button>
      </div>

      {step === 1 ? (
        <div className="animate-in">
          <div className="input-group">
            <label className="label">National ID / Mobile Number</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="input"
                placeholder="Ex: 1990261600123"
                value={nid}
                onChange={(e) => setNid(e.target.value)}
                style={{ paddingLeft: '2.75rem' }}
              />
              <Smartphone
                size={18}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--primary)',
                }}
              />
            </div>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleSendOtp}
            disabled={nid.length < 10}
          >
            OTP পাঠান <ArrowRight size={18} />
          </button>
        </div>
      ) : (
        <div className="animate-in">
          <div className="input-group">
            <label className="label">OTP Code</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="input"
                placeholder="• • • •"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={4}
                style={{
                  paddingLeft: '2.75rem',
                  letterSpacing: '0.65rem',
                  textAlign: 'center',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                }}
              />
              <ShieldCheck
                size={18}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--primary)',
                }}
              />
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.65rem' }}>
              প্রোটোটাইপ ডেমো OTP: <strong style={{ color: 'var(--primary)' }}>1234</strong>
            </p>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleLogin}
            disabled={otp !== '1234'}
          >
            ড্যাশবোর্ডে প্রবেশ করুন <ArrowRight size={18} />
          </button>
          <button
            className="btn btn-secondary"
            style={{ width: '100%', marginTop: '0.65rem' }}
            onClick={() => setStep(1)}
          >
            নম্বর পরিবর্তন করুন
          </button>
        </div>
      )}

      <div
        style={{
          marginTop: '1.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>এন্ড-টু-এন্ড এনক্রিপ্টেড</span>
        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>v2.0 Prototype</span>
      </div>
    </div>
  );
}
