const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';

const STEPS = [
  {
    num: '01',
    icon: '📱',
    title: 'GET A WALLET',
    desc: 'Download Phantom or Solflare wallet on your phone or browser. Create your wallet and securely store your seed phrase.',
    link: 'https://phantom.app',
    linkLabel: 'GET PHANTOM →',
  },
  {
    num: '02',
    icon: '💸',
    title: 'BUY SOLANA',
    desc: 'Purchase SOL from any exchange (Coinbase, Binance, Kraken) and send it to your wallet address. You need SOL to buy $NEB.',
    link: 'https://coinbase.com',
    linkLabel: 'BUY SOL →',
  },
  {
    num: '03',
    icon: '🔄',
    title: 'GO TO PUMP.FUN',
    desc: 'Head to pump.fun and paste the $NEB contract address. Connect your wallet and set your slippage to 5-10% for a smooth purchase.',
    link: `https://pump.fun/coin/${CA}`,
    linkLabel: 'OPEN PUMP.FUN →',
  },
  {
    num: '04',
    icon: '🚀',
    title: 'BUY $NEB',
    desc: 'Enter the amount of SOL you want to swap for $NEB. Click swap, confirm the transaction — you\'re now part of the Nebbles mission!',
    link: `https://pump.fun/coin/${CA}`,
    linkLabel: 'BUY $NEB NOW →',
  },
];

export default function HowToBuy() {
  return (
    <section id="how-to-buy" style={{
      position: 'relative',
      padding: '8rem 2rem',
      background: `
        radial-gradient(ellipse at 80% 50%, rgba(50,30,120,0.35) 0%, rgba(22,27,53,1) 60%),
        #161b35
      `,
      overflow: 'hidden',
    }}>
      <span className="bg-text right" style={{ color: 'rgba(139,111,204,0.05)' }}>BUY</span>
      <div className="bracket br-tr" />
      <div className="bracket br-bl" />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 5 }}>
        {/* HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-in">
          <div className="hazard" style={{ margin: '0 auto 1rem', justifyContent: 'center', display: 'flex' }}>
            {[...Array(7)].map((_, i) => <div key={i} />)}
          </div>
          <p style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#8B6FCC', textTransform: 'uppercase' }}>
            // MISSION BRIEFING
          </p>
          <h2 style={{
            fontFamily: '"Impact", sans-serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            textTransform: 'uppercase',
            letterSpacing: '-1px',
            lineHeight: '1',
            marginTop: '0.5rem',
          }}>
            HOW TO <span style={{ color: '#A98EE8' }}>BUY $NEB</span>
          </h2>
        </div>

        {/* STEPS GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
          marginBottom: '3rem',
        }} className="steps-grid">
          {STEPS.map((step, i) => (
            <div key={i} className="glass-card animate-in" style={{
              padding: '2rem 1.5rem',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              animationDelay: `${i * 0.12}s`,
              borderTop: '2px solid rgba(139,111,204,0.3)',
            }}
            onMouseEnter={e => e.currentTarget.style.borderTopColor = '#C4A9FF'}
            onMouseLeave={e => e.currentTarget.style.borderTopColor = 'rgba(139,111,204,0.3)'}
            >
              {/* STEP NUMBER */}
              <div style={{
                fontFamily: '"Impact", sans-serif',
                fontSize: '4rem',
                color: 'rgba(139,111,204,0.1)',
                lineHeight: '1',
                position: 'absolute',
                top: '0.75rem',
                right: '1rem',
                letterSpacing: '-2px',
              }}>{step.num}</div>

              <div style={{ fontSize: '2.5rem' }}>{step.icon}</div>

              <h3 style={{
                fontFamily: '"Impact", sans-serif',
                fontSize: '1.4rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text)',
                lineHeight: '1.2',
              }}>{step.title}</h3>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', lineHeight: '1.7', flex: 1 }}>
                {step.desc}
              </p>

              <a href={step.link} target="_blank" rel="noreferrer" style={{
                fontSize: '0.68rem',
                letterSpacing: '2px',
                color: '#8B6FCC',
                textDecoration: 'none',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(139,111,204,0.3)',
                paddingBottom: '2px',
                alignSelf: 'flex-start',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#C4A9FF'; e.currentTarget.style.borderColor = '#C4A9FF'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#8B6FCC'; e.currentTarget.style.borderColor = 'rgba(139,111,204,0.3)'; }}
              >
                {step.linkLabel}
              </a>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="animate-in" style={{
          position: 'relative',
          padding: '2.5rem',
          background: 'rgba(16,14,44,0.7)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(139,111,204,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
          flexWrap: 'wrap',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: '8px',
            background: 'linear-gradient(180deg, #8B6FCC, #C4A9FF)',
          }} />
          <div style={{ paddingLeft: '1rem' }}>
            <h3 style={{
              fontFamily: '"Impact", sans-serif',
              fontSize: '1.8rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              lineHeight: '1.1',
            }}>
              READY TO JOIN THE<br />
              <span style={{ color: '#A98EE8' }}>COSMIC MISSION?</span>
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
              Zero taxes · Community driven · 1B supply · 100% on-chain
            </p>
          </div>
          <a
            href={`https://pump.fun/coin/${CA}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            id="htb-buy-btn"
            style={{ fontSize: '1.3rem', padding: '1rem 2.5rem' }}
          >
            🚀 BUY $NEB NOW
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
