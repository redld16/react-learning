import { useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTab } from '../redux/features/searchSlice';

const Tabs = () => {
  const tabs = ['photos', 'videos', 'gifs'];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  const [isPending, startTransition] = useTransition();

  return (
    <div className="inline-flex bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative transition-colors">
      {isPending && <div />}

      {tabs.map((elem) => (
        <button
          key={elem}
          className={`
            cursor-pointer relative px-8 py-2.5 text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ease-in-out
            ${
              activeTab === elem
                ? 'bg-slate-800 text-indigo-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
            }
          `}
          onClick={() => {
            startTransition(() => {
              dispatch(setActiveTab(elem));
            });
          }}
        >
          {elem}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
