import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Chromiq from './pages/Chromiq';
import Typiq from './pages/Typiq';
import Fontiq from './pages/Fontiq';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chromiq" element={<Chromiq />} />
        <Route path="/typiq" element={<Typiq />} />
        <Route path="/fontiq" element={<Fontiq />} />
      </Routes>
    </Router>
  );
}
