import { Link } from 'react-router-dom';
import { Palette, Type, Search, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Footer from './Footer';

export default function Home() {
  const [stats, setStats] = useState({
    chromiq: 0,
    typiq: 0,
    fontiq: 0,
    rank: 'Rookie'
  });

  useEffect(() => {
    const savedStats = localStorage.getItem('optiqo_stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const games = [
    {
      id: 'chromiq',
      title: 'Chromiq',
      tagline: 'Master the spectrum of color.',
      icon: <Palette size={48} className="text-purple-500" />,
      path: '/chromiq',
      color: '#6d5dfc'
    },
    {
      id: 'typiq',
      title: 'Typiq',
      tagline: 'Perfect your kerning eye.',
      icon: <Type size={48} className="text-blue-500" />,
      path: '/typiq',
      color: '#8abdff'
    },
    {
      id: 'fontiq',
      title: 'Fontiq',
      tagline: 'Identify the world\'s best type.',
      icon: <Search size={48} className="text-pink-500" />,
      path: '/fontiq',
      color: '#ff8a8a'
    }
  ];

  return (
    <>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <header style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '4rem', color: 'var(--accent)', marginBottom: '0.5rem' }}
            className="word-display"
          >
            OPTIQO
          </motion.h1>

        </header>

        <div className="game-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={game.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="nm-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div className="nm-panel" style={{ marginBottom: '1.5rem', padding: '1.5rem', borderRadius: '50%' }}>
                    {game.icon}
                  </div>
                  <h2 style={{ marginBottom: '0.5rem' }}>{game.title}</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{game.tagline}</p>
                  <div className="nm-btn" style={{ marginTop: 'auto' }}>
                    Play Now
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
      <Footer />
    </>
  );
}
