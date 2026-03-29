const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/xk5UotHYUabjiB02?width=800&height=800&quality=95&format=auto';
const BANNER_URL = 'https://cdn.dexscreener.com/cms/images/9Cc8XZc-tUxqGJDt?width=1500&height=500&quality=95&format=auto';

export default function Lore() {
  return (
    <section id="lore" style={{
      position: 'relative',
      padding: '8rem 2rem',
      background: '#111526',
      overflow: 'hidden',
    }}>
      {/* SIDE GLOW */}
      <div style={{
        position: 'absolute',
        left: '-10%', top: '20%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(100,70,200,0.18) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <span className="bg-text left" style={{ top: '10%' }}>LORE</span>
      <div className="bracket br-tl" />
      <div className="bracket br-br" />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 5,
      }} className="lore-grid">

        {/* IMAGE SIDE */}
        <div className="animate-in" style={{ position: 'relative' }}>
          {/* Banner image as blurred bg decoration */}
          <div style={{
            position: 'absolute',
            top: '-20px', left: '-20px', right: '20px', bottom: '20px',
            backgroundImage: `url(${BANNER_URL})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.1,
            borderRadius: '4px',
            filter: 'blur(2px)',
          }} />

          <img
            src={MASCOT_URL}
            alt="Nebbles — origin story"
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              maxWidth: '450px',
              transform: 'rotate(-3deg)',
              filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.9)) drop-shadow(0 0 40px rgba(139,111,204,0.35))',
              transition: 'transform 0.4s ease',
              display: 'block',
              margin: '0 auto',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'rotate(0deg) scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'rotate(-3deg)'}
          />

          {/* CLASSIFIED STAMP */}
          <div style={{
            position: 'absolute',
            bottom: '10%', right: '5%',
            border: '4px solid rgba(139,111,204,0.65)',
            borderRadius: '4px',
            padding: '0.5rem 1rem',
            transform: 'rotate(12deg)',
            zIndex: 3,
          }}>
            <span style={{
              fontFamily: '"Impact", sans-serif',
              fontSize: '1.1rem',
              color: 'rgba(169,142,232,0.75)',
              letterSpacing: '3px',
            }}>CLASSIFIED</span>
          </div>
        </div>

        {/* TEXT SIDE */}
        <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="hazard">
            {[...Array(6)].map((_, i) => <div key={i} />)}
          </div>

          <p style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#8B6FCC', textTransform: 'uppercase' }}>
            // CLASSIFIED DOSSIER #NEB-001
          </p>

          <h2 style={{
            fontFamily: '"Impact", sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            textTransform: 'uppercase',
            letterSpacing: '-1px',
            lineHeight: '1',
            color: 'var(--text)',
          }}>
            SUBJECT:<br />
            <span style={{ color: '#A98EE8', textShadow: '0 0 30px rgba(139,111,204,0.45)' }}>NEBBLES</span><br />
            THE COSMIC<br />
            MOUSE
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { label: 'ORIGIN', content: 'Deep-space research station NEB-7. Subject escaped containment during a routine cosmic ray bombardment experiment.' },
              { label: 'MUTATION', content: 'Exposure to interstellar energy has granted subject unlimited degen potential and an unbreakable bullish mindset.' },
              { label: 'OBJECTIVE', content: 'To pump to 1 billion market cap, colonize the moon, and make every holder a millionaire. One tiny paw at a time.' },
              { label: 'STATUS', content: 'EXTREMELY BULLISH. Currently trading on Solana. Zero taxes. Community-driven. Fully based.' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: '0.85rem 1rem',
                background: 'rgba(22,27,53,0.7)',
                backdropFilter: 'blur(8px)',
                borderLeft: '3px solid rgba(139,111,204,0.4)',
              }}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '3px', color: '#8B6FCC', marginBottom: '0.3rem' }}>[{item.label}]</div>
                <p style={{ fontSize: '0.82rem', color: 'rgba(220,210,255,0.75)', lineHeight: '1.6' }}>{item.content}</p>
              </div>
            ))}
          </div>

          <a
            href="https://x.com/i/communities/2038315506180985067"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
            id="lore-join-btn"
          >
            🐭 JOIN THE MISSION
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .lore-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
