'use client';

import { useState } from 'react';
import { FUEL_TYPES } from '@/lib/constants';
import { User, Car, FileUp, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ApplyWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    nid: '',
    phone: '',
    vehicleNo: '',
    fuelType: 'octane',
    documentName: '',
  });
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const router = useRouter();

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleNidVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      setFormData((prev) => ({ ...prev, name: 'Md Mujahidul Islam' }));
    }, 1200);
  };

  const steps = [
    { id: 1, label: 'ব্যক্তিগত', icon: <User size={16} /> },
    { id: 2, label: 'গাড়ি', icon: <Car size={16} /> },
    { id: 3, label: 'ডকুমেন্ট', icon: <FileUp size={16} /> },
    { id: 4, label: 'নিশ্চিত', icon: <ShieldCheck size={16} /> },
  ];

  return (
    <div className="animate-in">
      {/* Stepper */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.35rem', position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: '18px',
            left: '10%',
            right: '10%',
            height: '2px',
            background: 'var(--border)',
            zIndex: 0,
          }}
        />
        {steps.map((s) => {
          const active = step >= s.id;
          return (
            <div
              key={s.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 1,
                flex: 1,
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: active ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--surface-solid)',
                  border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: active ? '#031510' : 'var(--text-muted)',
                  boxShadow: active ? '0 0 14px rgba(16, 185, 129, 0.35)' : 'none',
                }}
              >
                {step > s.id ? <CheckCircle2 size={17} /> : s.icon}
              </div>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  marginTop: '0.45rem',
                  color: active ? 'var(--primary)' : 'var(--text-muted)',
                }}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="card animate-in" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          {step === 1 && (
            <div className="animate-in">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Step 1: ব্যক্তিগত তথ্য</h3>
              <div className="input-group">
                <label className="label">National ID (এনআইডি)</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    className="input"
                    placeholder="Ex: 1990261600123"
                    value={formData.nid}
                    onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                    disabled={verified}
                  />
                  {!verified && (
                    <button
                      className="btn btn-primary"
                      onClick={handleNidVerify}
                      disabled={formData.nid.length < 10 || verifying}
                      style={{ flexShrink: 0 }}
                    >
                      {verifying ? <Loader2 size={17} className="animate-spin" /> : 'Verify'}
                    </button>
                  )}
                </div>
                {verified && (
                  <p style={{ color: 'var(--success)', fontSize: '0.75rem', marginTop: '0.45rem', fontWeight: 600 }}>
                    ✓ NID Verified by Election Commission
                  </p>
                )}
              </div>

              <div className="input-group">
                <label className="label">ফুল নাম (স্বয়ংক্রিয়ভাবে সংগৃহীত)</label>
                <input type="text" className="input" value={formData.name} readOnly placeholder="Verify NID to load name" />
              </div>

              <div className="input-group">
                <label className="label">মোবাইল নম্বর</label>
                <input
                  type="text"
                  className="input"
                  placeholder="017XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Step 2: গাড়ির তথ্য</h3>
              <div className="input-group">
                <label className="label">গাড়ির রেজিস্ট্রেশন নম্বর</label>
                <input
                  type="text"
                  className="input"
                  placeholder="ঢাকা মেট্রো-গ-১২-৩৪৫৬"
                  value={formData.vehicleNo}
                  onChange={(e) => setFormData({ ...formData, vehicleNo: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="label">জ্বালানীর ধরন (Fuel Type)</label>
                <select
                  className="input"
                  value={formData.fuelType}
                  onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                >
                  {FUEL_TYPES.map((f) => (
                    <option key={f.value} value={f.value} style={{ background: '#0f172a', color: '#f8fafc' }}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Step 3: ডকুমেন্ট আপলোড</h3>
              <label
                style={{
                  display: 'block',
                  border: '2px dashed var(--border-strong)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem 1.25rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: 'rgba(16, 185, 129, 0.05)',
                }}
              >
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setFormData({ ...formData, documentName: file.name });
                  }}
                />
                <div
                  style={{
                    background: 'var(--primary-light)',
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                  }}
                >
                  <FileUp size={26} color="var(--primary)" />
                </div>
                <p style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                  {formData.documentName ? `নির্বাচিত ফাইল: ${formData.documentName}` : 'গাড়ির ব্লু-বুক আপলোড করুন'}
                </p>
                <p style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>JPG, PNG অথবা PDF (সর্বোচ্চ ৫MB)</p>
              </label>

              <div
                style={{
                  marginTop: '1.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  background: 'var(--surface-elevated)',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                }}
              >
                <ShieldCheck size={19} color="var(--primary)" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  আপনার তথ্য এনক্রিপ্টেড এবং শুধুমাত্র অফিসিয়াল ফুয়েল কার্ড ইস্যু করার জন্য ব্যবহৃত হবে।
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in" style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem',
                  boxShadow: 'var(--shadow-glow)',
                }}
              >
                <CheckCircle2 size={40} color="#031510" />
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.6rem' }}>আবেদন জমা হয়েছে!</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                আপনার আবেদনটি সিস্টেমে যুক্ত করা হয়েছে। ৪৮ ঘণ্টার মধ্যে যাচাই শেষে SMS-এ জানানো হবে।
              </p>
              <div
                style={{
                  textAlign: 'left',
                  background: 'var(--surface-elevated)',
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  display: 'grid',
                  gap: '0.4rem',
                }}
              >
                <p><strong>আবেদনকারী:</strong> {formData.name || 'Md Mujahidul Islam'}</p>
                <p><strong>গাড়ি নম্বর:</strong> {formData.vehicleNo || 'ঢাকা মেট্রো-গ-১২-৩৪৫৬'}</p>
                <p><strong>জ্বালানী:</strong> {formData.fuelType.toUpperCase()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          {step > 1 && step < 4 && (
            <button className="btn btn-secondary" onClick={prevStep} style={{ flex: 1 }}>
              <ArrowLeft size={16} /> পেছনে
            </button>
          )}
          {step < 4 ? (
            <button className="btn btn-primary" onClick={nextStep} style={{ flex: 2 }}>
              {step === 3 ? 'আবেদন জমা দিন' : 'পরবর্তী ধাপ'} <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => router.push('/dashboard')} style={{ width: '100%' }}>
              ড্যাশবোর্ডে ফিরে যান <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
