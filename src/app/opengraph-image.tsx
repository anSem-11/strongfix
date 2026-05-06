import { ImageResponse } from 'next/og'

export const alt = 'StrongFix — Ремонт и обслуживание тренажёров в СПб'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0B0B0F',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: '#C6FF3D',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
            }}
          >
            🔧
          </div>
          <div style={{ display: 'flex', color: '#F5F5F5', fontSize: 28, fontWeight: 900, letterSpacing: '-1px' }}>
            <span>STRONG</span><span style={{ color: '#C6FF3D' }}>FIX</span>
          </div>
        </div>

        {/* Center: Headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <p style={{ color: '#A8A8B3', fontSize: 18, margin: '0 0 16px', letterSpacing: '3px', textTransform: 'uppercase' }}>
            Ремонт и обслуживание тренажёров
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              color: '#F5F5F5',
              fontSize: 80,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-4px',
              textTransform: 'uppercase',
            }}
          >
            <span>Держим ваш зал</span>
            <span style={{ color: '#C6FF3D' }}>в строю</span>
          </div>
        </div>

        {/* Bottom: Metrics + city */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
          {[
            { v: '13+', l: 'лет опыта' },
            { v: '20+', l: 'марок' },
            { v: 'СПб', l: 'Санкт-Петербург' },
          ].map((m) => (
            <div key={m.v} style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#C6FF3D', fontSize: 40, fontWeight: 900, lineHeight: 1 }}>{m.v}</span>
              <span style={{ color: '#A8A8B3', fontSize: 16, marginTop: 4 }}>{m.l}</span>
            </div>
          ))}
          <div
            style={{
              marginLeft: 'auto',
              background: '#141418',
              border: '1px solid #26262C',
              borderRadius: 12,
              padding: '10px 20px',
              color: '#A8A8B3',
              fontSize: 16,
            }}
          >
            strongfix.ru
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
