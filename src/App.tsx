/* App.tsx */
import React, { createContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Header from './components/Header';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import './index.css';

export const ThemeContext = createContext({});

const themes = {
  theme1: { name: 'Theme 1', className: 'theme1' },
  theme2: { name: 'Theme 2', className: 'theme2' },
  theme3: { name: 'Theme 3', className: 'theme3' },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'theme1');

  useEffect(() => { localStorage.setItem('theme', theme); }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      <div className={themes[theme].className + ' transition-all duration-500 min-h-screen'}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

const App = () => (
  <Router>
    <ThemeProvider>
      <Header />

      <div className="px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </ThemeProvider>
  </Router>
);

export default App;