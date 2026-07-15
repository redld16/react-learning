import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ResultGrid from './components/ResultGrid';
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';
import CollectionPage from './pages/CollectionPage';
import { clearResults, setSearchQuerry } from './redux/features/searchSlice';

function App() {
  const dispatch = useDispatch();
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored ? stored === 'dark' : true; 
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleClearAll = () => {
    dispatch(clearResults());
    dispatch(setSearchQuerry(''));
  };

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="min-h-screen w-full selection:bg-indigo-500/30">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800 shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-start gap-10">
          <NavLink
            to="/"
            onClick={handleClearAll}
            className="flex items-center"
          >
            <span
              className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r
             from-indigo-400 to-cyan-400"
            >
              Media Explorer
            </span>
          </NavLink>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-200'} text-xl`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/collection"
            className={({ isActive }) =>
              `font-semibold transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-200'} text-xl`
            }
          >
            Collection
          </NavLink>
          <button
            className="cursor-pointer font-semibold text-slate-400 hover:text-slate-200 text-xl"
            onClick={toggleTheme}
          >
            {isDark ? 'Light' : 'Dark'}
          </button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 space-y-8">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex flex-col items-center gap-6 mt-8 mb-12 ">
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
