const ITEMS = [
  '🐭 NEBBLES TO THE MOON', '🚀 SMALL MOUSE BIG UNIVERSE', '⭐ $NEB ON SOLANA',
  '🔥 BUY NOW ON PUMP.FUN', '🌌 COSMIC MOUSE DEGEN', '💫 NEB IS THE WAY',
  '🪐 THE GALAXY BELONGS TO NEBBLES', '💰 PUMP IT TO THE STARS', '🐀 BORN IN A LAB DESTINED FOR SPACE',
  '✨ JOIN THE NEBBLES COMMUNITY',
];

export default function TickerBar() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div style={{
      background: '#0d0b22',
      borderTop: '2px solid rgba(139,111,204,0.6)',
      borderBottom: '2px solid rgba(139,111,204,0.6)',
      overflow: 'hidden',
      padding: '0.85rem 0',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{
        display: 'flex',
        gap: '4rem',
        animation: 'ticker 30s linear infinite',
        width: 'max-content',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: '"Impact", sans-serif',
            fontSize: '1.05rem',
            letterSpacing: '2px',
            color: i % 2 === 0 ? 'var(--text)' : '#A98EE8',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>{item}</span>
        ))}
      </div>
    </div>
  );
}
