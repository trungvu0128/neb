import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

function XIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.633 5.901-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';

export default function Header({ token }) {
  const [copied, setCopied] = useState(false);

  function copyCA() {
    navigator.clipboard.writeText(CA).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <header style={{
      position: 'fixed', top: '1.25rem', left: '50%',
      transform: 'translateX(-50%)',
      width: '92%', maxWidth: '1200px',
      zIndex: 1000,
      background: 'rgba(8, 5, 30, 0.88)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(139, 111, 204, 0.3)',
      borderRadius: '999px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(139,111,204,0.08)',
      padding: '0.65rem 1.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
    }}>
      {/* LOGO */}
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <span style={{
          fontFamily: '"Impact", sans-serif',
          fontSize: '1.4rem',
          letterSpacing: '1px',
          color: '#A98EE8',
        }}>$NEB</span>
        <span style={{ fontSize: '0.7rem', color: 'rgba(196,169,255,0.4)', fontFamily: 'monospace', letterSpacing: '2px' }}>NEBBLES</span>
      </a>

      {/* NAV LINKS */}
      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="nav-links">
        {['Tokenomics','Lore','How to Buy','Chart'].map(link => (
          <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} style={{
            color: 'rgba(220,210,255,0.5)', fontSize: '0.7rem', letterSpacing: '2px',
            textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = '#A98EE8'}
          onMouseLeave={e => e.target.style.color = 'rgba(220,210,255,0.5)'}
          >{link}</a>
        ))}
      </nav>

      {/* RIGHT ACTIONS */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Price pill */}
        <span style={{
          background: 'rgba(139,111,204,0.12)', border: '1px solid rgba(139,111,204,0.3)',
          borderRadius: '999px', padding: '0.25rem 0.75rem',
          fontSize: '0.7rem', fontFamily: 'monospace', color: '#A98EE8',
          whiteSpace: 'nowrap',
        }}>{token.priceChange24h} 24h</span>

        {/* Twitter */}
        <a href="https://x.com/i/communities/2038315506180985067" target="_blank" rel="noreferrer"
          style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(196,169,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', textDecoration: 'none', transition: 'all 0.2s',
            flexShrink: 0,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,111,204,0.2)'; e.currentTarget.style.borderColor = '#8B6FCC'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(196,169,255,0.15)'; }}
        >
          <XIcon size={15} />
        </a>

        {/* BUY */}
        <a href={`https://pump.fun/coin/${CA}`} target="_blank" rel="noreferrer"
          className="btn-primary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.85rem' }}>
          BUY $NEB
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </header>
  );
}
