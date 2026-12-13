'use client';

import { useState } from 'react';
import { MOCK_STATIONS } from '@/lib/constants';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export default function FuelStationMap() {
  const [selectedId, setSelectedId] = useState(MOCK_STATIONS[0].id);
  const selectedStation = MOCK_STATIONS.find((s) => s.id === selectedId) ?? MOCK_STATIONS[0];

  const pinPositions = [
    { top: '28%', left: '26%' },
    { top: '44%', left: '62%' },
    { top: '22%', left: '72%' },
  ];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${selectedStation.lat},${selectedStation.lng}`;

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Navigation size={17} color="var(--primary)" /> নিকটস্থ ফুয়েল স্টেশন
        </h3>
        <span className="pill">{MOCK_STATIONS.length}টি অনুমোদিত পাম্প</span>
      </div>

      {/* Interactive Dark Radar Map */}
      <div
        style={{
          position: 'relative',
          height: '290px',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          backgroundColor: '#0b1324',
          backgroundImage:
            'linear-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        {/* Radar Glow Rings */}
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            width: '210px',
            height: '210px',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: '1px dashed rgba(16, 185, 129, 0.25)',
            pointerEvents: 'none',
          }}
        />

        {MOCK_STATIONS.map((station, i) => {
          const pos = pinPositions[i % pinPositions.length];
          const isSelected = station.id === selectedId;
          return (
            <button
              key={station.id}
              type="button"
              onClick={() => setSelectedId(station.id)}
              style={{
                position: 'absolute',
                top: pos.top,
                left: pos.left,
                transform: 'translate(-50%, -50%)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                zIndex: isSelected ? 20 : 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  background: isSelected ? 'var(--primary)' : 'var(--surface-solid)',
                  color: isSelected ? '#031510' : 'var(--primary)',
                  padding: '7px',
                  borderRadius: '50%',
                  border: `2px solid ${isSelected ? '#ffffff' : 'var(--primary)'}`,
                  boxShadow: isSelected ? '0 0 18px rgba(16, 185, 129, 0.7)' : 'var(--shadow-sm)',
                  transition: 'var(--transition)',
                }}
              >
                <MapPin size={16} />
              </div>
              <span
                style={{
                  marginTop: '4px',
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: isSelected ? 'var(--primary)' : 'rgba(15, 23, 42, 0.9)',
                  color: isSelected ? '#031510' : 'var(--text-primary)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  border: '1px solid var(--border)',
                }}
              >
                {station.name}
              </span>
            </button>
          );
        })}

        {/* Selected Station Overlay */}
        <div
          className="glass"
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '0.75rem',
            right: '0.75rem',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div>
            <p style={{ fontSize: '0.86rem', fontWeight: 700 }}>{selectedStation.name}</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              {selectedStation.address} • OPEN
            </p>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '0.5rem 0.8rem', fontSize: '0.74rem', textDecoration: 'none', flexShrink: 0 }}
          >
            নেভিগেট <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Station List */}
      <div style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {MOCK_STATIONS.map((station) => {
          const isSelected = station.id === selectedId;
          return (
            <div
              key={station.id}
              onClick={() => setSelectedId(station.id)}
              className="card card-interactive"
              style={{
                padding: '0.85rem 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
              }}
            >
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <div style={{ background: 'var(--primary-light)', padding: '8px', borderRadius: '10px' }}>
                  <MapPin size={18} color="var(--primary)" />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>{station.name}</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{station.address}</p>
                </div>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)' }}>OPEN</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
