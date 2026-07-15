import ResultGrid from './components/ResultGrid';
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 py-12 px-6 md:px-12 selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-br from-indigo-400 to-cyan-400">
            Media Explorer
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto"></p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <SearchBar />
          <Tabs />
        </div>

        <ResultGrid />
      </div>
    </div>
  );
}

export default App;
