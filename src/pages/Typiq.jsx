import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const WORDS = [
  "KERNING", "TYPIQ", "DESIGN", "OPTIC", "BALANCE", "SPACE", "LETTER", "FONT", "AVENIR", "HELVETICA"
];

export default function Typiq() {
  const [word, setWord] = useState("");
  const [spacings, setSpacings] = useState([]);
  const [targetSpacings, setTargetSpacings] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [score, setScore] = useState(null);
  const [showCorrect, setShowCorrect] = useState(false);

  const initGame = () => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setWord(randomWord);
    
    // Select one random pair to be the "fixer" pair
    const fixerIndex = Math.floor(Math.random() * (randomWord.length - 1));
    setActiveIndex(fixerIndex);

    // All other spacings are 0 (correct), only the fixerIndex is random
    const initial = Array(randomWord.length - 1).fill(0).map((_, i) => 
      i === fixerIndex ? (Math.floor(Math.random() * 50) - 25) : 0
    );
    setSpacings(initial);
    
    // Target spacings (0 is "correct" in our relative space)
    setTargetSpacings(Array(randomWord.length - 1).fill(0));
    
    setScore(null);
    setShowCorrect(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleSpacingChange = (val) => {
    const newSpacings = [...spacings];
    newSpacings[activeIndex] = parseInt(val);
    setSpacings(newSpacings);
  };

  const calculateScore = () => {
    // Only compare the activeIndex spacing for single-pair mode
    const diff = Math.abs(spacings[activeIndex] - targetSpacings[activeIndex]);
    
    // Max diff is 30 based on slider range
    const finalScore = Math.max(0, Math.round(100 - (diff / 30 * 100)));
    setScore(finalScore);
    setShowCorrect(true);

    // Save stats
    const savedStats = JSON.parse(localStorage.getItem('optiqo_stats') || '{"chromiq":0,"typiq":0,"fontiq":0,"rank":"Rookie"}');
    savedStats.typiq += finalScore;
    
    // Update rank
    const total = savedStats.chromiq + savedStats.typiq + savedStats.fontiq;
    if (total > 5000) savedStats.rank = 'Master';
    else if (total > 2500) savedStats.rank = 'Elite';
    else if (total > 1000) savedStats.rank = 'Expert';
    else if (total > 500) savedStats.rank = 'Skilled';
    
    localStorage.setItem('optiqo_stats', JSON.stringify(savedStats));
  };

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Link to="/" className="nm-btn" style={{ width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
          <ArrowLeft size={20} />
        </Link>
        <h1>TYPIQ</h1>
        <div style={{ width: '45px' }}></div>
      </header>

      <div className="nm-card" style={{ marginBottom: '2rem', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        <div className="word-display scroll-x" style={{ display: 'flex', fontSize: '5rem', fontWeight: 700, fontFamily: 'serif', letterSpacing: '0' }}>
          {word.split('').map((char, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ color: i === activeIndex || i === activeIndex + 1 ? 'var(--accent)' : 'inherit' }}>
                {char}
              </span>
              {i < word.length - 1 && (
                <div 
                  onClick={() => i === activeIndex && setActiveIndex(i)}
                  style={{ 
                    width: `${40 + spacings[i]}px`, 
                    height: '60px', 
                    cursor: i === activeIndex ? 'pointer' : 'default',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    transition: 'width 0.2s ease',
                    opacity: i === activeIndex ? 1 : 0.2
                  }}
                >
                  <div style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%',
                    backgroundColor: i === activeIndex ? 'var(--accent)' : 'var(--text-secondary)',
                    boxShadow: i === activeIndex ? '0 0 10px var(--accent)' : 'none',
                    transition: 'all 0.2s ease',
                    zIndex: 2
                  }}></div>
                  {showCorrect && (
                    <div style={{ 
                      position: 'absolute', 
                      width: '40px', 
                      height: '4px', 
                      backgroundColor: 'rgba(40, 167, 69, 0.3)',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      borderRadius: '2px'
                    }}></div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="game-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="nm-card">
            <h3>Adjust Spacing</h3>
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <label>Pair: {word[activeIndex]}{word[activeIndex+1]}</label>
                <span>{spacings[activeIndex]} units</span>
              </div>
              <input 
                type="range" min="-30" max="30" 
                value={spacings[activeIndex] || 0} 
                onChange={(e) => handleSpacingChange(e.target.value)} 
                disabled={score !== null}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              {score === null ? (
                <button className="nm-btn nm-btn-primary" style={{ flex: 1 }} onClick={calculateScore}>
                  <CheckCircle2 size={20} /> Submit Answer
                </button>
              ) : (
                <button className="nm-btn nm-btn-primary" style={{ flex: 1 }} onClick={initGame}>
                  <RotateCcw size={20} /> Play Again
                </button>
              )}
            </div>
          </div>

          {score !== null && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="nm-card"
              style={{ textAlign: 'center' }}
            >
              <h2 style={{ fontSize: '2.5rem', color: 'var(--accent)' }}>{score}%</h2>
              <p>Rank: {score > 90 ? 'Master Kerner' : score > 70 ? 'Skilled' : 'Rookie'}</p>
            </motion.div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Empty or other content for the second column if needed */}
        </div>
      </div>
    </div>
  );
}
