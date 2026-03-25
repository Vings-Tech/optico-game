import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle2, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

const FONT_LEVELS = [
  { name: 'Roboto', category: 'Sans-Serif', options: ['Roboto', 'Inter', 'Open Sans', 'Lato'], level: 'Beginner' },
  { name: 'Playfair Display', category: 'Serif', options: ['Playfair Display', 'Georgia', 'Times New Roman', 'Libre Baskerville'], level: 'Beginner' },
  { name: 'Montserrat', category: 'Sans-Serif', options: ['Montserrat', 'Raleway', 'Poppins', 'Oswald'], level: 'Beginner' },
  { name: 'Open Sans', category: 'Sans-Serif', options: ['Open Sans', 'Roboto', 'Lato', 'Noto Sans'], level: 'Beginner' },
  { name: 'Lato', category: 'Sans-Serif', options: ['Lato', 'Open Sans', 'Roboto', 'Source Sans Pro'], level: 'Beginner' },
  { name: 'Oswald', category: 'Sans-Serif', options: ['Oswald', 'Anton', 'Bebas Neue', 'Impact'], level: 'Beginner' },
  { name: 'Raleway', category: 'Sans-Serif', options: ['Raleway', 'Montserrat', 'Poppins', 'Quicksand'], level: 'Beginner' },
  { name: 'Poppins', category: 'Sans-Serif', options: ['Poppins', 'Montserrat', 'Raleway', 'Inter'], level: 'Beginner' },
  { name: 'Merriweather', category: 'Serif', options: ['Merriweather', 'Lora', 'PT Serif', 'Georgia'], level: 'Beginner' },
  { name: 'PT Serif', category: 'Serif', options: ['PT Serif', 'Merriweather', 'Lora', 'Times New Roman'], level: 'Beginner' },
  
  { name: 'Lora', category: 'Serif', options: ['Lora', 'Merriweather', 'PT Serif', 'Crimson Text'], level: 'Intermediate' },
  { name: 'Space Grotesk', category: 'Display', options: ['Space Grotesk', 'Syne', 'Work Sans', 'Inter'], level: 'Intermediate' },
  { name: 'Bebas Neue', category: 'Display', options: ['Bebas Neue', 'Anton', 'Oswald', 'Impact'], level: 'Intermediate' },
  { name: 'Crimson Text', category: 'Serif', options: ['Crimson Text', 'Lora', 'EB Garamond', 'Libre Baskerville'], level: 'Intermediate' },
  { name: 'Libre Baskerville', category: 'Serif', options: ['Libre Baskerville', 'Playfair Display', 'Georgia', 'Baskervville'], level: 'Intermediate' },
  { name: 'Work Sans', category: 'Sans-Serif', options: ['Work Sans', 'Inter', 'Roboto', 'Space Grotesk'], level: 'Intermediate' },
  { name: 'Anton', category: 'Display', options: ['Anton', 'Bebas Neue', 'Oswald', 'Impact'], level: 'Intermediate' },
  { name: 'Syne', category: 'Display', options: ['Syne', 'Space Grotesk', 'Outfit', 'Montserrat'], level: 'Intermediate' },
  { name: 'Fira Code', category: 'Monospace', options: ['Fira Code', 'JetBrains Mono', 'Roboto Mono', 'Source Code Pro'], level: 'Intermediate' },
  { name: 'Roboto Mono', category: 'Monospace', options: ['Roboto Mono', 'JetBrains Mono', 'Fira Code', 'Ubuntu Mono'], level: 'Intermediate' },
  
  { name: 'JetBrains Mono', category: 'Monospace', options: ['JetBrains Mono', 'Fira Code', 'Roboto Mono', 'Source Code Pro'], level: 'Pro' },
  { name: 'Cormorant Garamond', category: 'Serif', options: ['Cormorant Garamond', 'EB Garamond', 'Spectral', 'Cinzel'], level: 'Pro' },
  { name: 'Outfit', category: 'Sans-Serif', options: ['Outfit', 'Lexend', 'Plus Jakarta Sans', 'Urbanist'], level: 'Pro' },
  { name: 'Source Code Pro', category: 'Monospace', options: ['Source Code Pro', 'Roboto Mono', 'Inconsolata', 'Courier Prime'], level: 'Pro' },
  { name: 'EB Garamond', category: 'Serif', options: ['EB Garamond', 'Cormorant Garamond', 'Garamond', 'Spectral'], level: 'Pro' },
  { name: 'Spectral', category: 'Serif', options: ['Spectral', 'Lora', 'Merriweather', 'Crimson Text'], level: 'Pro' },
  { name: 'Cinzel', category: 'Serif', options: ['Cinzel', 'Trajan', 'Cormorant Garamond', 'Playfair Display'], level: 'Pro' },
  { name: 'Lexend', category: 'Sans-Serif', options: ['Lexend', 'Outfit', 'Comfortaa', 'Quicksand'], level: 'Pro' },
  { name: 'Plus Jakarta Sans', category: 'Sans-Serif', options: ['Plus Jakarta Sans', 'Inter', 'Manrope', 'Urbanist'], level: 'Pro' },
  { name: 'Urbanist', category: 'Sans-Serif', options: ['Urbanist', 'Outfit', 'Montserrat', 'Plus Jakarta Sans'], level: 'Pro' },
  
  { name: 'Arvo', category: 'Serif', options: ['Arvo', 'Zilla Slab', 'Roboto Slab', 'Bitter'], level: 'Pro' },
  { name: 'Zilla Slab', category: 'Serif', options: ['Zilla Slab', 'Arvo', 'Roboto Slab', 'Courier Prime'], level: 'Pro' },
  { name: 'Abril Fatface', category: 'Display', options: ['Abril Fatface', 'Playfair Display', 'Bodoni', 'Prata'], level: 'Pro' },
  { name: 'Righteous', category: 'Display', options: ['Righteous', 'Comfortaa', 'Fredoka One', 'Pacifico'], level: 'Pro' },
  { name: 'Fredoka One', category: 'Display', options: ['Fredoka One', 'Quicksand', 'Comfortaa', 'Nunito'], level: 'Pro' },
  { name: 'Pacifico', category: 'Handwriting', options: ['Pacifico', 'Dancing Script', 'Lobster', 'Satisfy'], level: 'Pro' },
  { name: 'Dancing Script', category: 'Handwriting', options: ['Dancing Script', 'Pacifico', 'Great Vibes', 'Satisfy'], level: 'Pro' },
  { name: 'Caveat', category: 'Handwriting', options: ['Caveat', 'Indie Flower', 'Shadows Into Light', 'Permanent Marker'], level: 'Pro' },
  { name: 'Comfortaa', category: 'Display', options: ['Comfortaa', 'Fredoka One', 'Quicksand', 'Lexend'], level: 'Pro' },
];

export default function Fontiq() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('playing'); // playing, finished
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const font = FONT_LEVELS[currentLevel];

  useEffect(() => {
    if (font) {
      const shuffled = [...font.options].sort(() => Math.random() - 0.5);
      setShuffledOptions(shuffled);
    }
  }, [currentLevel]);

  const handleOptionClick = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    const correct = option === font.name;
    setIsCorrect(correct);
    if (correct) {
      setScore(prev => prev + 100);
    }
  };

  const nextLevel = () => {
    if (currentLevel < FONT_LEVELS.length - 1) {
      setCurrentLevel(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setGameState('finished');
      saveStats();
    }
  };

  const saveStats = () => {
    const savedStats = JSON.parse(localStorage.getItem('optiqo_stats') || '{"chromiq":0,"typiq":0,"fontiq":0,"rank":"Rookie"}');
    savedStats.fontiq += score;
    
    const total = savedStats.chromiq + savedStats.typiq + savedStats.fontiq;
    if (total > 5000) savedStats.rank = 'Master';
    else if (total > 2500) savedStats.rank = 'Elite';
    else if (total > 1000) savedStats.rank = 'Expert';
    else if (total > 500) savedStats.rank = 'Skilled';
    
    localStorage.setItem('optiqo_stats', JSON.stringify(savedStats));
  };

  const resetGame = () => {
    setCurrentLevel(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setGameState('playing');
  };

  if (gameState === 'finished') {
    return (
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="nm-card" style={{ maxWidth: '600px', margin: '4rem auto' }}>
          <Trophy size={80} color="gold" style={{ marginBottom: '2rem' }} />
          <h1>Game Complete!</h1>
          <p style={{ fontSize: '1.5rem', margin: '1rem 0' }}>Your Score: {score}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <button className="nm-btn nm-btn-primary" onClick={resetGame}>Play Again</button>
            <Link to="/" className="nm-btn">Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Link to="/" className="nm-btn" style={{ width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
          <ArrowLeft size={20} />
        </Link>
        <h1>FONTIQ</h1>
        <div className="nm-panel" style={{ padding: '0.5rem 1rem' }}>
          Score: {score}
        </div>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="nm-card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <span className="nm-panel" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}>Level {currentLevel + 1} / {FONT_LEVELS.length}</span>
            <span className="nm-panel" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}>{font.level}</span>
          </div>
          
          <div className="word-display" style={{ 
            fontSize: '4rem', 
            margin: '3rem 0', 
            fontFamily: font.name,
            transition: 'all 0.3s ease'
          }}>
            The quick brown fox
          </div>
        </div>

        <div className="game-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {shuffledOptions.map((option, i) => (
            <button
              key={i}
              className={`nm-btn ${selectedOption === option ? (isCorrect ? 'nm-btn-primary' : 'nm-btn-danger') : ''}`}
              onClick={() => handleOptionClick(option)}
              disabled={selectedOption !== null}
              style={{ 
                padding: '1.5rem', 
                fontSize: '1.1rem',
                backgroundColor: selectedOption === option ? (option === font.name ? '#28a745' : '#dc3545') : 'var(--bg)',
                color: selectedOption === option ? 'white' : 'var(--text-primary)'
              }}
            >
              {option}
            </button>
          ))}
        </div>

        {selectedOption && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: '2rem', textAlign: 'center' }}
          >
            <div className="nm-panel" style={{ marginBottom: '1.5rem' }}>
              {isCorrect ? (
                <p style={{ color: '#28a745', fontWeight: 700 }}>✓ Correct! {font.name} is a classic {font.category} font.</p>
              ) : (
                <p style={{ color: '#dc3545', fontWeight: 700 }}>✗ Incorrect. The correct answer is {font.name}.</p>
              )}
            </div>
            <button className="nm-btn nm-btn-primary" onClick={nextLevel}>
              {currentLevel < FONT_LEVELS.length - 1 ? 'Next Level' : 'Finish Game'}
            </button>
          </motion.div>
        )}
      </div>

      {/* Load fonts dynamically */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Roboto&family=Playfair+Display&family=Montserrat&family=Open+Sans&family=Lato&family=Oswald&family=Raleway&family=Poppins&family=Merriweather&family=PT+Serif&family=Lora&family=Space+Grotesk&family=Bebas+Neue&family=Crimson+Text&family=Libre+Baskerville&family=Work+Sans&family=Anton&family=Syne&family=Fira+Code&family=Roboto+Mono&family=JetBrains+Mono&family=Cormorant+Garamond&family=Outfit&family=Source+Code+Pro&family=EB+Garamond&family=Spectral&family=Cinzel&family=Lexend&family=Plus+Jakarta+Sans&family=Urbanist&family=Arvo&family=Zilla+Slab&family=Abril+Fatface&family=Righteous&family=Fredoka+One&family=Pacifico&family=Dancing+Script&family=Caveat&family=Comfortaa&display=swap');
        `}
      </style>
    </div>
  );
}
