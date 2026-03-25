import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle2, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export default function Chromiq() {
  const [targetColor, setTargetColor] = useState({ h: 0, s: 50, l: 50 });
  const [userColor, setUserColor] = useState({ h: 180, s: 50, l: 50 });
  const [score, setScore] = useState(null);
  const [mode, setMode] = useState('hue'); // hue, saturation, lightness, complementary, analogous, triadic, tetradic
  const [blindness, setBlindness] = useState('none'); // none, protanopia, deuteranopia, tritanopia

  const generateTarget = () => {
    setTargetColor({
      h: Math.floor(Math.random() * 360),
      s: Math.floor(Math.random() * 100),
      l: Math.floor(Math.random() * 100)
    });
    setScore(null);
  };

  useEffect(() => {
    generateTarget();
  }, []);

  const calculateScore = () => {
    const dh = Math.abs(targetColor.h - userColor.h);
    const ds = Math.abs(targetColor.s - userColor.s);
    const dl = Math.abs(targetColor.l - userColor.l);
    
    // Hue is circular
    const hueDiff = Math.min(dh, 360 - dh);
    
    const totalDiff = (hueDiff / 180 * 100) + ds + dl;
    const finalScore = Math.max(0, Math.round(100 - (totalDiff / 3)));
    setScore(finalScore);

    // Save stats
    const savedStats = JSON.parse(localStorage.getItem('optiqo_stats') || '{"chromiq":0,"typiq":0,"fontiq":0,"rank":"Rookie"}');
    savedStats.chromiq += finalScore;
    
    // Update rank
    const total = savedStats.chromiq + savedStats.typiq + savedStats.fontiq;
    if (total > 5000) savedStats.rank = 'Master';
    else if (total > 2500) savedStats.rank = 'Elite';
    else if (total > 1000) savedStats.rank = 'Expert';
    else if (total > 500) savedStats.rank = 'Skilled';
    
    localStorage.setItem('optiqo_stats', JSON.stringify(savedStats));
  };

  const getBlindnessFilter = (type) => {
    switch (type) {
      case 'protanopia': return 'url(#protanopia)';
      case 'deuteranopia': return 'url(#deuteranopia)';
      case 'tritanopia': return 'url(#tritanopia)';
      default: return 'none';
    }
  };

  const colorStyle = (color) => ({
    backgroundColor: `hsl(${color.h}, ${color.s}%, ${color.l}%)`,
    filter: getBlindnessFilter(blindness)
  });

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Link to="/" className="nm-btn" style={{ width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
          <ArrowLeft size={20} />
        </Link>
        <h1>CHROMIQ</h1>
        <div style={{ width: '45px' }}></div>
      </header>

      <div className="game-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Game Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="nm-card">
            <div className="mobile-stack" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ flex: 1 }}>
                <p style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Target</p>
                <div className="nm-panel" style={{ height: '150px', ...colorStyle(targetColor) }}></div>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Your Match</p>
                <div className="nm-panel" style={{ height: '150px', ...colorStyle(userColor) }}></div>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label>Hue: {userColor.h}°</label>
                </div>
                <input 
                  type="range" min="0" max="360" 
                  value={userColor.h} 
                  onChange={(e) => setUserColor({...userColor, h: parseInt(e.target.value)})} 
                  disabled={score !== null}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label>Saturation: {userColor.s}%</label>
                </div>
                <input 
                  type="range" min="0" max="100" 
                  value={userColor.s} 
                  onChange={(e) => setUserColor({...userColor, s: parseInt(e.target.value)})} 
                  disabled={score !== null}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label>Lightness: {userColor.l}%</label>
                </div>
                <input 
                  type="range" min="0" max="100" 
                  value={userColor.l} 
                  onChange={(e) => setUserColor({...userColor, l: parseInt(e.target.value)})} 
                  disabled={score !== null}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              {score === null ? (
                <button className="nm-btn nm-btn-primary" style={{ flex: 1 }} onClick={calculateScore}>
                  <CheckCircle2 size={20} /> Check Match
                </button>
              ) : (
                <button className="nm-btn nm-btn-primary" style={{ flex: 1 }} onClick={generateTarget}>
                  <RotateCcw size={20} /> Play Again
                </button>
              )}
            </div>
          </div>

          {score !== null && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="nm-card" 
              style={{ textAlign: 'center', backgroundColor: score > 90 ? '#d4edda' : 'var(--bg)' }}
            >
              <h2 style={{ fontSize: '3rem', color: 'var(--accent)' }}>{score}%</h2>
              <p>{score > 95 ? 'Perfect Eye!' : score > 80 ? 'Great Job!' : 'Keep Practicing!'}</p>
            </motion.div>
          )}
        </div>

        {/* Info & Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {score !== null && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div className="nm-card">
                <h3>Game Mode</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
                  {['hue', 'saturation', 'lightness', 'complementary'].map(m => (
                    <button 
                      key={m}
                      className={`nm-btn ${mode === m ? 'nm-btn-primary' : ''}`}
                      onClick={() => setMode(m)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="nm-card">
                <h3>Accessibility</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
                  {['none', 'protanopia', 'deuteranopia', 'tritanopia'].map(b => (
                    <button 
                      key={b}
                      className={`nm-btn ${blindness === b ? 'nm-btn-primary' : ''}`}
                      onClick={() => setBlindness(b)}
                      style={{ textTransform: 'capitalize' }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* SVG Filters for Color Blindness */}
      <svg style={{ display: 'none' }}>
        <filter id="protanopia">
          <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
        <filter id="deuteranopia">
          <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
        <filter id="tritanopia">
          <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
      </svg>
    </div>
  );
}
