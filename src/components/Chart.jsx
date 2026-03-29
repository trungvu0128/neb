const PAIR_ADDRESS = '5z1dww2HctdAsDaRqf5E5cXqFaB97wo32rrVhkM1JZbr';

export default function Chart({ token }) {
  return (
    <section id="chart" style={{
      position: 'relative',
      padding: '8rem 2rem',
      background: '#111526',
      overflow: 'hidden',
    }}>
      {/* RIGHT SIDE GLOW */}
      <div style={{
        position: 'absolute',
        right: '-10%', top: '30%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(100,70,200,0.14) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <span className="bg-text right" style={{ top: '10%' }}>CHART</span>
      <div className="bracket br-tl" />
      <div className="bracket br-br" />

      <div style={{ maxWidth: '1300px', margin: '0 auto', position: 'relative', zIndex: 5 }}>
        {/* HEADER ROW */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1.5rem' }} className="animate-in">
          <div>
            <div className="hazard" style={{ marginBottom: '1rem' }}>
              {[...Array(5)].map((_, i) => <div key={i} />)}
            </div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#8B6FCC', textTransform: 'uppercase' }}>
              // LIVE MARKET DATA
            </p>
            <h2 style={{
              fontFamily: '"Impact", sans-serif',
              fontSize: 'clamp(2rem, 4vw, 4rem)',
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              lineHeight: '1',
              marginTop: '0.4rem',
            }}>
              LIVE <span style={{ color: '#A98EE8' }}>CHART</span>
            </h2>
          </div>

          {/* PRICE PILL */}
          <div style={{
            background: 'rgba(16,14,44,0.8)',
            border: '1px solid rgba(139,111,204,0.3)',
            backdropFilter: 'blur(12px)',
            padding: '1rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem',
          }}>
            <span style={{ fontSize: '0.6rem', letterSpacing: '3px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Current Price</span>
            <span style={{ fontFamily: '"Impact", sans-serif', fontSize: '2.2rem', color: '#C4A9FF', letterSpacing: '1px' }}>
              {token.price}
            </span>
            <span style={{
              fontSize: '0.8rem',
              color: token.priceChange24h.startsWith('+') ? '#00e676' : '#ff5252',
              fontFamily: 'monospace',
            }}>{token.priceChange24h} (24h)</span>
          </div>
        </div>

        {/* DEXSCREENER CHART EMBED */}
        <div className="animate-in" style={{
          border: '1px solid rgba(139,111,204,0.2)',
          overflow: 'hidden',
          background: 'rgba(16,14,44,0.5)',
        }}>
          <iframe
            title="Nebbles $NEB DexScreener Chart"
            src={`https://dexscreener.com/solana/${PAIR_ADDRESS}?embed=1&theme=dark&trades=0&info=0`}
            style={{
              width: '100%',
              height: '650px',
              border: 'none',
              display: 'block',
            }}
            allow="clipboard-write"
          />
        </div>

        {/* QUICK STATS ROW */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          marginTop: '2rem',
        }} className="chart-stats-grid animate-in">
          {[
            { label: '24h Volume', value: token.volume, icon: '📊' },
            { label: 'Market Cap', value: token.mcap, icon: '💎' },
            { label: 'Buys (24h)', value: token.buys24h, icon: '🟢' },
            { label: 'Sells (24h)', value: token.sells24h, icon: '🔴' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'rgba(16,14,44,0.7)',
              border: '1px solid rgba(139,111,204,0.15)',
              backdropFilter: 'blur(8px)',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(139,111,204,0.45)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(139,111,204,0.15)'}
            >
              <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: '"Impact", sans-serif', fontSize: '1.3rem', color: 'var(--text)', letterSpacing: '1px' }}>{s.value}</div>
                <div style={{ fontSize: '0.6rem', letterSpacing: '2px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .chart-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .chart-stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
