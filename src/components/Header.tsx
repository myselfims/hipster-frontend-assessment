
import React, { useContext } from 'react';
import { ThemeContext } from '../App';

const Header = () => {
  const { theme, setTheme, themes } = useContext(ThemeContext);

  return (
    <header className="fixed top-0 left-0 right-0 flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow z-50">
      <h1 className="text-xl font-bold">MultiThemeApp</h1>
      <select value={theme} onChange={(e) => setTheme(e.target.value)} className="p-2 rounded border text-black">
        {Object.keys(themes).map((key) => (
          <option key={key} value={key}>{themes[key].name}</option>
        ))}
      </select>
    </header>
  );
};

export default Header;