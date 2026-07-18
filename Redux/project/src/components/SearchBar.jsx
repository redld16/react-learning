import { useState, useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
  const dispatch = useDispatch();
  const reduxQuery = useSelector((state) => state.search.query);

  const [searchText, setSearchText] = useState(reduxQuery);
  const [prevReduxQuery, setPrevReduxQuery] = useState(reduxQuery);
  const [isPending, startTransition] = useTransition();

  if (reduxQuery !== prevReduxQuery) {
    setPrevReduxQuery(reduxQuery);
    if (reduxQuery === '') {
      setSearchText('');
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchText.trim()) return;

    startTransition(() => {
      dispatch(setSearchQuery(searchText));
    });
  };

  return (
    <form className="w-full max-w-2xl relative" onSubmit={handleSubmit}>
      {/* Your existing input and button stay exactly the same */}
      <input
        type="text"
        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-full py-4 pl-6 pr-32 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
        placeholder="Search for 'cyberpunk city', 'nature'..."
        required
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <button
        disabled={isPending}
        className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white font-semibold px-6 rounded-full transition-colors active:scale-95 flex items-center justify-center"
        type="submit"
      >
        {isPending ? 'Processing...' : 'Search'}
      </button>
    </form>
  );
};

export default SearchBar;
