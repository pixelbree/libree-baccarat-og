import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

const THEMES = {
  moneydust: {
    name: 'MONEY DUST 2026',
    logo: 'moneydust.png',
    bg: 'linear-gradient(135deg, #0b0e17 0%, #2a0a12 50%, #0b0e17 100%)',
    border: '#f5c451',
    headerBg: '#7f1d1d',
    accent: '#f5c451',
  },
  blacklist: {
    name: 'BLACKLIST',
    logo: 'blacklist.png',
    bg: 'linear-gradient(135deg, #07090f 0%, #0d1b3e 50%, #07090f 100%)',
    border: '#2979ff',
    headerBg: '#0f295c',
    accent: '#60a5fa',
  },
  teamlucky: {
    name: 'TEAM LUCKY CASHBACK',
    logo: 'teamlucky.png',
    bg: 'linear-gradient(135deg, #07120a 0%, #143318 50%, #07120a 100%)',
    border: '#84cc16',
    headerBg: '#1a421f',
    accent: '#a3e635',
  },
  dimples: {
    name: "DIMPLE'S CHANNEL",
    logo: 'dimples.png',
    bg: 'linear-gradient(135deg, #160618 0%, #3b0d3c 50%, #160618 100%)',
    border: '#ff2e93',
    headerBg: '#6b1249',
    accent: '#f472b6',
  },
  libree: {
    name: 'LiBREE: BACCARAT CLUB',
    logo: 'libree.png',
    bg: 'linear-gradient(135deg, #081224 0%, #102a4c 50%, #081224 100%)',
    border: '#38bdf8',
    headerBg: '#12335b',
    accent: '#f5c451',
  },
};

function Card({ code }) {
  const rank = code.slice(0, -1);
  const suit = code.slice(-1);
  const isRed = suit === '♥' || suit === '♦';
  const color = isRed ? '#dc2626' : '#111827';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: 82,
        height: 114,
        background: '#ffffff',
        borderRadius: 10,
        padding: '8px 10px',
        border: '2px solid #e5e7eb',
        boxShadow: '0 8px 18px rgba(0,0,0,0.45)',
      }}
    >
      <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color }}>{rank}{suit}</div>
      <div style={{ display: 'flex', justifyContent: 'center', fontSize: 36, color }}>{suit}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 18, fontWeight: 700, color }}>{rank}{suit}</div>
    </div>
  );
}

export default async function handler(req) {
  const { searchParams, origin } = new URL(req.url);
  const themeKey = (searchParams.get('theme') || 'libree').toLowerCase();
  const t = THEMES[themeKey] || THEMES.libree;

  const round = searchParams.get('round') || '1';
  const pScore = searchParams.get('ps') || '9';
  const bScore = searchParams.get('bs') || '5';
  const outcome = (searchParams.get('out') || 'P').toUpperCase();
  const pCards = (searchParams.get('pc') || '7♠,2♥').split(',').filter(Boolean);
  const bCards = (searchParams.get('bc') || 'K♦,5♣').split(',').filter(Boolean);

  const outcomeLabel =
    outcome === 'P' ? 'PLAYER WINS' : outcome === 'B' ? 'BANKER WINS' : 'TIE GAME';
  const outcomeColor =
    outcome === 'P' ? '#3b82f6' : outcome === 'B' ? '#ef4444' : '#22c55e';

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: t.bg,
          padding: 24,
          fontFamily: 'sans-serif',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '100%',
            border: `3px solid ${t.border}`,
            borderRadius: 18,
            padding: 18,
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: t.headerBg,
              border: `1.5px solid ${t.border}`,
              borderRadius: 12,
              padding: '10px 16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <img
                src={`${origin}/logos/${t.logo}`}
                width={52}
                height={52}
                style={{ borderRadius: 26, border: `2px solid ${t.border}` }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color: t.accent }}>
                  {t.name}
                </div>
                <div style={{ display: 'flex', fontSize: 13, color: '#e5e7eb' }}>
                  OFFICIAL BACCARAT TABLE • ROUND #{round}
                </div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                background: outcomeColor,
                padding: '8px 18px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {outcomeLabel}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color: '#60a5fa' }}>
                PLAYER • {pScore}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {pCards.map((c, i) => (
                  <Card key={i} code={c} />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: t.accent }}>VS</div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color: '#f87171' }}>
                BANKER • {bScore}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {bCards.map((c, i) => (
                  <Card key={i} code={c} />
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', fontSize: 13, color: '#cbd5e1' }}>
            No-Commission Punto Banco • Powered by LiBREE Baccarat Club
          </div>
        </div>
      </div>
    ),
    { width: 900, height: 420 }
  );
}
