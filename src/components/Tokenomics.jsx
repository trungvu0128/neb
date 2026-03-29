const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';
const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/xk5UotHYUabjiB02?width=800&height=800&quality=95&format=auto';

export default function Tokenomics({ token }) {
  const leftStats = [
    { label: '💵 Current Price', value: token.price, sub: 'LIVE USD PRICE', color: '#C4A9FF' },
    { label: '📊 Market Cap', value: token.mcap, sub: 'FULLY DILUTED', color: '#A98EE8' },
    { label: '📈 24h Volume', value: token.volume, sub: 'TOTAL TRADED', color: '#8B6FCC' },
  ];

  const rightStats = [
    { label: '💧 Liquidity', value: token.liquidity, sub: 'POOL DEPTH', color: '#C4A9FF' },
    { label: '🟢 Buys (24h)', value: token.buys24h, sub: 'BUY TRANSACTIONS', color: '#00e676' },
    { label: '🔴 Sells (24h)', value: token.sells24h, sub: 'SELL TRANSACTIONS', color: '#ff5252' },
  ];

  return (
    <section id="tokenomics" style={{
      position: 'relative',
      padding: '8rem 2rem',
      background: `
        radial-gradient(ellipse at 50% 50%, rgba(50, 30, 120, 0.45) 0%, rgba(8, 7, 26, 1) 65%),
        #08071a
      `,
      overflow: 'hidden',
    }}>
      <span className="bg-text left">TOKEN</span>
      <span className="bg-text right">OMICS</span>
      <div className="bracket br-tr" />
      <div className="bracket br-bl" />

      {/* SECTION HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', position: 'relative', zIndex: 5 }} className="animate-in">
        <div className="hazard" style={{ margin: '0 auto 1rem', justifyContent: 'center', display: 'flex' }}>
          {[...Array(7)].map((_, i) => <div key={i} />)}
        </div>
        <p style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#8B6FCC', textTransform: 'uppercase' }}>// MISSION STATS</p>
        <h2 style={{
          fontFamily: '"Impact", sans-serif',
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          textTransform: 'uppercase',
          letterSpacing: '-1px',
          lineHeight: '1',
          marginTop: '0.5rem',
        }}>
          COSMIC <span style={{ color: '#A98EE8' }}>TOKENOMICS</span>
        </h2>
      </div>

      {/* ORBITAL LAYOUT */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 420px 1fr',
        gap: '2rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 5,
      }} className="tokenomics-grid">

        {/* LEFT STATS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {leftStats.map((s, i) => (
            <div key={i} className="hud-stat animate-in" style={{ animationDelay: `${i * 0.1}s`, borderColor: s.color }}>
              <span className="hud-stat-label">{s.label}</span>
              <span className="hud-stat-value" style={{ color: s.color }}>{s.value}</span>
              <span className="hud-stat-sub">{s.sub}</span>
            </div>
          ))}
        </div>

        {/* CENTER MASCOT */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '520px' }}>
          {/* Glow */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(100,70,200,0.25) 0%, transparent 65%)',
            borderRadius: '50%',
          }} />

          {/* HUD rings */}
          <div className="hud-ring" />
          <div className="hud-ring-inner" />

          {/* Scan line */}
          <div className="scan-line" />

          <img
            src={MASCOT_URL}
            alt="Nebbles tokenomics orbital"
            style={{
              position: 'relative',
              zIndex: 5,
              width: '100%',
              maxWidth: '380px',
              filter: 'drop-shadow(0 0 60px rgba(139,111,204,0.55)) drop-shadow(0 20px 40px rgba(0,0,0,0.9))',
            }}
          />

          {/* TOKEN INFO BADGE */}
          <div style={{
            position: 'absolute',
            bottom: '0', left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(8,5,30,0.9)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(139,111,204,0.4)',
            padding: '0.65rem 1.5rem',
            textAlign: 'center',
            zIndex: 10,
            whiteSpace: 'nowrap',
          }}>
            <div style={{ fontFamily: '"Impact", sans-serif', fontSize: '1.5rem', color: '#A98EE8', letterSpacing: '2px' }}>$NEB</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', letterSpacing: '2px' }}>NEBBLES · SOLANA</div>
          </div>
        </div>

        {/* RIGHT STATS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {rightStats.map((s, i) => (
            <div key={i} className="hud-stat right-border animate-in" style={{ animationDelay: `${i * 0.1}s`, borderColor: s.color }}>
              <span className="hud-stat-label">{s.label}</span>
              <span className="hud-stat-value" style={{ color: s.color }}>{s.value}</span>
              <span className="hud-stat-sub">{s.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SUPPLY + TAX INFO */}
      <div style={{
        maxWidth: '800px',
        margin: '4rem auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
        position: 'relative',
        zIndex: 5,
      }} className="supply-grid animate-in">
        {[
          { label: 'Total Supply', value: '1,000,000,000', unit: '$NEB', icon: '🪙' },
          { label: 'Buy / Sell Tax', value: '0%', unit: 'ZERO TAX', icon: '🎯' },
          { label: 'LP Status', value: 'LOCKED', unit: 'SAFU', icon: '🔒' },
        ].map((item, i) => (
          <div key={i} className="glass-card" style={{
            padding: '1.5rem',
            textAlign: 'center',
            border: '1px solid rgba(139,111,204,0.2)',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
            <div style={{ fontFamily: '"Impact", sans-serif', fontSize: '1.8rem', color: '#C4A9FF', letterSpacing: '1px' }}>{item.value}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', letterSpacing: '2px', marginTop: '0.25rem' }}>{item.label}</div>
            <div style={{ fontSize: '0.6rem', color: '#8B6FCC', letterSpacing: '2px', marginTop: '0.1rem' }}>{item.unit}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 1000px) {
          .tokenomics-grid {
            grid-template-columns: 1fr !important;
          }
          .tokenomics-grid > div:nth-child(2) {
            order: -1;
            height: 380px !important;
          }
        }
        @media (max-width: 600px) {
          .supply-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
