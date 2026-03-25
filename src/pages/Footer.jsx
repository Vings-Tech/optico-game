import { Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Neumorphic/Skeuomorphic Light Theme Constants
  const bg = '#e0e0e0';
  const shadowDark = '#bebebe';
  const shadowLight = '#ffffff';
  const textPrimary = '#44476a';
  const textSecondary = '#757575';
  const accent = '#6d5dfc';

  const skeuomorphicCard = {
    background: bg,
    borderRadius: '30px',
    boxShadow: `20px 20px 60px ${shadowDark}, -20px -20px 60px ${shadowLight}`,
    border: '1px solid rgba(255, 255, 255, 0.4)',
  };

  const skeuomorphicBtn = {
    background: bg,
    borderRadius: '16px',
    boxShadow: `6px 6px 12px ${shadowDark}, -6px -6px 12px ${shadowLight}`,
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: textPrimary,
    textDecoration: 'none',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    padding: '1rem 2rem',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <footer style={{
      backgroundColor: bg,
      color: textPrimary,
      padding: '6rem 2rem 4rem',
      fontFamily: "'Inter', sans-serif",
      marginTop: 'auto',
      position: 'relative'
    }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main Footer Plate */}
        <div style={{
          ...skeuomorphicCard,
          padding: '4rem',
          marginBottom: '4rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '3rem'
          }}>
            {/* Left Side: Branding & Quote */}
            <div style={{ flex: '1', minWidth: '320px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '2rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: bg,
                  boxShadow: `inset 4px 4px 8px ${shadowDark}, inset -4px -4px 8px ${shadowLight}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px'
                }}>
                  <img src="/icon.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <h2 style={{
                  fontSize: '2.4rem',
                  fontWeight: '800',
                  margin: 0,
                  letterSpacing: '2px',
                  color: textPrimary
                }}>
                  OPTI<span style={{ color: accent }}>QO</span>
                </h2>
              </div>
              <div style={{
                padding: '1.5rem',
                borderRadius: '16px',
                background: bg,
                boxShadow: `inset 6px 6px 12px ${shadowDark}, inset -6px -6px 12px ${shadowLight}`,
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <p style={{
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: textSecondary,
                  lineHeight: '1.7',
                  margin: 0
                }}>
                  "The best code is the code that goes unnoticed , because it works so flawlessly."
                </p>
              </div>
            </div>

            {/* Right Side: Chat & Socials */}
            <div style={{ textAlign: 'center', minWidth: '300px' }}>
              <p style={{
                fontSize: '0.85rem',
                fontWeight: '800',
                color: textSecondary,
                textTransform: 'uppercase',
                letterSpacing: '3px',
                marginBottom: '2rem'
              }}>
                CHAT WITH DEVELOPER
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>

                <a
                  href="https://www.instagram.com/vingstech.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={skeuomorphicBtn}
                  className="light-skeuo-btn"
                >
                  <Instagram size={22} color={accent} />
                  <span style={{ fontWeight: 700 }}>Instagram</span>
                </a>

                <a
                  href="https://wa.me/+918778264166"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={skeuomorphicBtn}
                  className="light-skeuo-btn"
                >
                  <MessageCircle size={22} color={accent} />
                  <span style={{ fontWeight: 700 }}>WhatsApp</span>
                </a>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: textSecondary,
          fontSize: '0.95rem',
          fontWeight: '600',
          flexWrap: 'wrap',
          gap: '2rem',
          padding: '0 1rem'
        }}>
          <div>
            &copy; {currentYear} <span style={{ color: textPrimary }}>OPTIQO</span>. Crafted with passion.
          </div>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: bg,
            boxShadow: `4px 4px 8px ${shadowDark}, -4px -4px 8px ${shadowLight}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px'
          }}>
            <img src="/icon.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.6 }} />
          </div>
          <div>
            Powered by <span style={{ color: textPrimary }}>Vings Tech Projects</span>
          </div>
        </div>
      </div>

      <style>{`
        .light-skeuo-btn {
          width: 220px;
          justify-content: center;
        }
        .light-skeuo-btn:hover {
          color: ${accent} !important;
          transform: translateY(-3px);
          box-shadow: 10px 10px 20px ${shadowDark}, -10px -10px 20px ${shadowLight} !important;
        }
        .light-skeuo-btn:active {
          transform: translateY(1px);
          box-shadow: inset 4px 4px 8px ${shadowDark}, inset -4px -4px 8px ${shadowLight} !important;
        }
      `}</style>
    </footer>
  );
}
