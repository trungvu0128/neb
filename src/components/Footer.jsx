import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

function XIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.633 5.901-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';
const PAIR_ADDRESS = '5z1dww2HctdAsDaRqf5E5cXqFaB97wo32rrVhkM1JZbr';

export default function Footer({ token }) {
  const [copied, setCopied] = useState(false);

  function copyCA() {
    navigator.clipboard.writeText(CA).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <footer style={{
      position: 'relative',
      padding: '6rem 2rem 3rem',
      background: '#0e1228',
      overflow: 'hidden',
    }}>
      {/* BOTTOM GLOW */}
      <div style={{
        position: 'absolute',
        left: '50%', bottom: '-10%',
        transform: 'translateX(-50%)',
        width: '700px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(100,70,200,0.2) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* TOP GRADIENT BAR */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '6px',
        background: 'linear-gradient(90deg, #161b35, #8B6FCC 30%, #C4A9FF 50%, #8B6FCC 70%, #161b35)',
      }} />

      {/* MASSIVE BG TEXT */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '50%',
        transform: 'translateX(-50%) translateY(-50%) scaleY(1.3)',
        fontFamily: '"Impact", sans-serif',
        fontSize: 'clamp(6rem, 20vw, 22rem)',
        color: 'rgba(139,111,204,0.04)',
        lineHeight: '0.8',
        letterSpacing: '-4px',
        pointerEvents: 'none',
        userSelect: 'none',
        whiteSpace: 'nowrap',
      }}>NEBBLES</div>

      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem',
        textAlign: 'center',
      }}>
        {/* LOGO */}
        <div>
          <div style={{
            fontFamily: '"Impact", sans-serif',
            fontSize: 'clamp(4rem, 10vw, 8rem)',
            letterSpacing: '-2px',
            lineHeight: '0.9',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #8B6FCC, #C4A9FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>$NEB</div>
          <p style={{ fontSize: '1rem', color: 'var(--text-dim)', letterSpacing: '4px', marginTop: '0.5rem' }}>
            NEBBLES · THE COSMIC MOUSE OF SOLANA
          </p>
        </div>

        {/* TAGLINE */}
        <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', maxWidth: '500px', lineHeight: '1.7' }}>
          Small mouse. Big universe. Join the most degenerate rodent expedition 
          in the cosmos and pump it straight to the stars. 🐭🚀
        </p>

        {/* CA COPY */}
        <button
          id="copy-ca-footer"
          className="ca-bar"
          onClick={copyCA}
          style={{ maxWidth: '600px', width: '100%', justifyContent: 'center' }}
        >
          <span style={{ fontSize: '0.6rem', color: '#8B6FCC', letterSpacing: '2px', flexShrink: 0 }}>CA:</span>
          <span style={{ fontFamily: 'monospace', fontSize: '0.65rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{CA}</span>
          <span style={{ color: '#8B6FCC', flexShrink: 0 }}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </span>
        </button>

        {/* SOCIALS */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {[
            { href: 'https://x.com/i/communities/2038315506180985067', id: 'footer-twitter', content: <XIcon size={22} /> },
            { href: `https://dexscreener.com/solana/${PAIR_ADDRESS}`, id: 'footer-dex', content: '📈' },
            { href: `https://pump.fun/coin/${CA}`, id: 'footer-pump', content: '🚀' },
          ].map(({ href, id, content }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noreferrer"
              id={id}
              style={{
                width: '60px', height: '60px', borderRadius: '50%',
                background: 'rgba(139,111,204,0.08)',
                border: '1px solid rgba(139,111,204,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(139,111,204,0.25)';
                e.currentTarget.style.borderColor = '#8B6FCC';
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(139,111,204,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(139,111,204,0.08)';
                e.currentTarget.style.borderColor = 'rgba(139,111,204,0.2)';
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
              }}
            >{content}</a>
          ))}
        </div>

        {/* CTA BUTTONS */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href={`https://pump.fun/coin/${CA}`} target="_blank" rel="noreferrer"
            className="btn-primary" id="footer-buy-btn"
            style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}>
            🚀 BUY $NEB ON PUMP.FUN
          </a>
          <a href={`https://dexscreener.com/solana/${PAIR_ADDRESS}`} target="_blank" rel="noreferrer"
            className="btn-outline" id="footer-chart-btn">
            📊 VIEW CHART
          </a>
        </div>

        {/* DIVIDER */}
        <div style={{ width: '100%', height: '1px', background: 'rgba(139,111,204,0.12)' }} />

        {/* BOTTOM BAR */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.65rem',
          color: 'rgba(196,169,255,0.25)',
          letterSpacing: '1px',
        }}>
          <span>© 2025 NEBBLES ($NEB). ALL RIGHTS RESERVED.</span>
          <span style={{ textAlign: 'right', maxWidth: '500px' }}>
            $NEB is a meme token with no intrinsic value or financial return expectation. 
            Not financial advice. Trade at your own risk. For entertainment purposes only.
          </span>
        </div>
      </div>
    </footer>
  );
}
