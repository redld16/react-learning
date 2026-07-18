import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ResultGrid from './components/ResultGrid';
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';
import CollectionPage from './pages/CollectionPage';
import { clearResults, setSearchQuery } from './redux/features/searchSlice';

function App() {
  const dispatch = useDispatch();
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleClearAll = () => {
    dispatch(clearResults());
    dispatch(setSearchQuery(''));
  };

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 selection:bg-indigo-500/30">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-300/50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <NavLink
            to="/"
            onClick={handleClearAll}
            className="flex items-center shrink-0"
          >
            <span className="text-lg md:text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">
              Media Explorer
            </span>
          </NavLink>

          <div className="flex items-center gap-4 md:gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-semibold transition-colors text-sm md:text-lg ${isActive ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/collection"
              className={({ isActive }) =>
                `font-semibold transition-colors text-sm md:text-lg ${isActive ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`
              }
            >
              Collection
            </NavLink>
            <button
              className="cursor-pointer text-lg md:text-xl transition-transform active:scale-90"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex flex-col items-center gap-6 mt-8 mb-12">
                  <SearchBar />
                  <Tabs />
                </div>
                <ResultGrid />
              </>
            }
          />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>
      </main>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme={isDark ? 'dark' : 'light'}
      />
    </div>
  );
}

export default App;
