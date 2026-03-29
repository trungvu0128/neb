import { useState } from 'react';
import { Copy, Check, ArrowDown } from 'lucide-react';

const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';
const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/xk5UotHYUabjiB02?width=800&height=800&quality=95&format=auto';

export default function Hero({ token }) {
  const [copied, setCopied] = useState(false);

  function copyCA() {
    navigator.clipboard.writeText(CA).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const orbs = [
    { size: 48, top: '18%', left: '12%', delay: '0s', dur: '3.5s' },
    { size: 30, top: '35%', left: '7%', delay: '0.7s', dur: '4.2s' },
    { size: 55, top: '55%', left: '18%', delay: '1.4s', dur: '3.8s' },
    { size: 22, top: '72%', left: '8%', delay: '0.3s', dur: '5s' },
    { size: 40, top: '20%', right: '12%', delay: '0.9s', dur: '4s' },
    { size: 28, top: '40%', right: '8%', delay: '1.8s', dur: '3.2s' },
    { size: 52, top: '62%', right: '15%', delay: '0.5s', dur: '4.5s' },
    { size: 20, top: '78%', right: '6%', delay: '1.2s', dur: '3.7s' },
  ];

  return (
    <section id="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      background: `
        radial-gradient(ellipse at 50% 50%, rgba(50, 30, 120, 0.55) 0%, rgba(22, 27, 53, 1) 70%),
        #161b35
      `,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* STAR FIELD */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          radial-gradient(1px 1px at 8% 12%, rgba(255,255,255,0.9) 0%, transparent 100%),
          radial-gradient(1px 1px at 22% 5%, rgba(255,255,255,0.7) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 38% 18%, rgba(196,169,255,0.8) 0%, transparent 100%),
          radial-gradient(1px 1px at 55% 8%, rgba(255,255,255,0.6) 0%, transparent 100%),
          radial-gradient(1px 1px at 72% 22%, rgba(255,255,255,0.9) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 85% 10%, rgba(196,169,255,0.7) 0%, transparent 100%),
          radial-gradient(1px 1px at 92% 35%, rgba(255,255,255,0.5) 0%, transparent 100%),
          radial-gradient(1px 1px at 15% 55%, rgba(255,255,255,0.6) 0%, transparent 100%),
          radial-gradient(2px 2px at 5% 75%, rgba(139,111,204,0.7) 0%, transparent 100%),
          radial-gradient(1px 1px at 48% 80%, rgba(255,255,255,0.5) 0%, transparent 100%),
          radial-gradient(1px 1px at 78% 68%, rgba(255,255,255,0.7) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 95% 82%, rgba(196,169,255,0.6) 0%, transparent 100%),
          radial-gradient(1px 1px at 30% 90%, rgba(255,255,255,0.4) 0%, transparent 100%),
          radial-gradient(1px 1px at 62% 92%, rgba(255,255,255,0.6) 0%, transparent 100%)
        `,
      }} />

      {/* GALAXY SWIRLS */}
      <div style={{
        position: 'absolute', left: '5%', top: '35%',
        width: '80px', height: '80px', zIndex: 1, opacity: 0.4,
        animation: 'float 6s ease-in-out infinite',
      }}>
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="40" rx="35" ry="12" stroke="#7BB8CC" strokeWidth="1.5" opacity="0.6"/>
          <ellipse cx="40" cy="40" rx="20" ry="6" stroke="#A8D8EA" strokeWidth="1" opacity="0.5"/>
          <circle cx="40" cy="40" r="4" fill="#E0F5FF" opacity="0.8"/>
        </svg>
      </div>
      <div style={{
        position: 'absolute', right: '8%', top: '55%',
        width: '60px', height: '60px', zIndex: 1, opacity: 0.35,
        animation: 'floatAlt 8s ease-in-out infinite',
      }}>
        <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="30" cy="30" rx="26" ry="9" stroke="#CC88E8" strokeWidth="1.5" opacity="0.6"/>
          <ellipse cx="30" cy="30" rx="14" ry="4.5" stroke="#E0AAFF" strokeWidth="1" opacity="0.5"/>
          <circle cx="30" cy="30" r="3" fill="#F8E0FF" opacity="0.8"/>
        </svg>
      </div>

      {/* BG TEXT */}
      <span className="bg-text left">NEBBLES</span>
      <span className="bg-text right">COSMIC</span>

      {/* CORNER BRACKETS */}
      <div className="bracket br-tl" />
      <div className="bracket br-br" />

      {/* FLOATING ORBS */}
      {orbs.map((o, i) => (
        <div key={i} className="coin" style={{
          width: o.size, height: o.size,
          top: o.top, left: o.left, right: o.right,
          animation: `floatCoin ${o.dur} ease-in-out ${o.delay} infinite alternate`,
        }} />
      ))}

      {/* MAIN CONTENT */}
      <div style={{
        position: 'relative', zIndex: 10,
        width: '100%', maxWidth: '1300px',
        margin: '0 auto', padding: '0 2rem',
        paddingTop: '6rem',
        display: 'grid',
        gridTemplateColumns: '1fr 420px 1fr',
        alignItems: 'center',
        gap: '2rem',
        minHeight: '100vh',
      }} className="hero-grid">

        {/* LEFT COL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <div className="hazard">
              {[...Array(5)].map((_, i) => <div key={i} />)}
            </div>
          </div>

          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#8B6FCC', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              // SOLANA MEME TOKEN
            </p>
            <h1 style={{
              fontFamily: '"Impact", sans-serif',
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              lineHeight: '0.9',
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              color: 'var(--text)',
            }}>
              SMALL<br />
              <span style={{ color: '#A98EE8', textShadow: '0 0 40px rgba(139,111,204,0.6)' }}>MOUSE.</span><br />
              BIG<br />
              UNIVERSE.
            </h1>
          </div>

          <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem', lineHeight: '1.7', maxWidth: '320px' }}>
            Nebbles has escaped the lab and launched himself into the cosmic void. 
            The scrappiest rodent in the galaxy is going straight to the moon — 
            one tiny paw at a time.
          </p>

          {/* CA COPY */}
          <button
            id="copy-ca-hero"
            className="ca-bar"
            onClick={copyCA}
            style={{ width: '100%' }}
            title="Click to copy contract address"
          >
            <span style={{ fontSize: '0.6rem', color: '#8B6FCC', letterSpacing: '2px', flexShrink: 0 }}>CA:</span>
            <span className="ca-addr" style={{ fontFamily: 'monospace', fontSize: '0.65rem' }}>{CA}</span>
            <span className="ca-icon">
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </span>
          </button>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={`https://pump.fun/coin/${CA}`} target="_blank" rel="noreferrer"
              className="btn-primary" id="hero-buy-btn">
              🚀 BUY $NEB
            </a>
            <a href="https://x.com/i/communities/2038315506180985067" target="_blank" rel="noreferrer"
              className="btn-outline" id="hero-twitter-btn">
              COMMUNITY
            </a>
          </div>
        </div>

        {/* CENTER — MASCOT */}
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '82vh',
        }}>
          {/* Glow ring behind mascot */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '380px',
            height: '380px',
            background: 'radial-gradient(circle, rgba(100,70,200,0.3) 0%, transparent 70%)',
            borderRadius: '50%',
            zIndex: 1,
          }} />

          {/* HUD rings */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '400px', zIndex: 2 }}>
            <div className="hud-ring" />
            <div className="hud-ring-inner" />
          </div>

          <img
            src={MASCOT_URL}
            alt="Nebbles the cosmic mouse mascot"
            style={{
              position: 'relative',
              zIndex: 5,
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              filter: 'drop-shadow(0 0 50px rgba(139,111,204,0.5)) drop-shadow(0 30px 60px rgba(0,0,0,0.9))',
              objectFit: 'contain',
            }}
          />

          {/* Floating stickers */}
          <div style={{
            position: 'absolute', top: '15%', left: '-20px',
            fontSize: '2.2rem', animation: 'float 3.5s ease-in-out infinite',
            zIndex: 6, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))',
          }}>🌌</div>
          <div style={{
            position: 'absolute', top: '25%', right: '-10px',
            fontSize: '1.8rem', animation: 'floatAlt 4s ease-in-out infinite',
            zIndex: 6, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))',
          }}>⭐</div>
          <div style={{
            position: 'absolute', top: '10%', right: '10%',
            fontSize: '2rem', animation: 'float 5s ease-in-out 1s infinite',
            zIndex: 6, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))',
          }}>✨</div>
        </div>

        {/* RIGHT COL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-end', textAlign: 'right' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div className="hazard">
              {[...Array(5)].map((_, i) => <div key={i} />)}
            </div>
          </div>

          {/* LIVE STATS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', maxWidth: '320px' }}>
            <div className="hud-stat right-border">
              <span className="hud-stat-label">💰 Price</span>
              <span className="hud-stat-value" style={{ color: '#C4A9FF' }}>{token.price}</span>
            </div>
            <div className="hud-stat right-border">
              <span className="hud-stat-label">📈 24h Change</span>
              <span className="hud-stat-value" style={{ color: token.priceChange24h.startsWith('+') ? '#00e676' : '#ff5252' }}>
                {token.priceChange24h}
              </span>
            </div>
            <div className="hud-stat right-border">
              <span className="hud-stat-label">🏪 Market Cap</span>
              <span className="hud-stat-value">{token.mcap}</span>
            </div>
          </div>

          <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', lineHeight: '1.6', maxWidth: '300px' }}>
            Chain: <span style={{ color: '#A98EE8' }}>SOLANA</span> · DEX: <span style={{ color: '#A98EE8' }}>PUMP.FUN</span>
            <br />Total Supply: <span style={{ color: '#C4A9FF' }}>1,000,000,000</span> $NEB
          </p>

          <a href="#tokenomics" style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            color: 'var(--text-dim)', fontSize: '0.7rem', letterSpacing: '2px',
            textTransform: 'uppercase', textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#A98EE8'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}
          >
            EXPLORE DATA <ArrowDown size={14} />
          </a>
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '120px',
        background: 'linear-gradient(transparent, #161b35)',
        zIndex: 8,
      }} />

      <style>{`
        @media (max-width: 1000px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto auto;
            padding-top: 7rem !important;
          }
          .hero-grid > div:nth-child(2) {
            height: 50vh !important;
            order: -1;
          }
          .hero-grid > div:nth-child(1),
          .hero-grid > div:nth-child(3) {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-grid > div:nth-child(1) .ca-bar { text-align: left; }
        }
      `}</style>
    </section>
  );
}
