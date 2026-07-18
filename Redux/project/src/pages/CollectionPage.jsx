import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import ResultCard from '../components/ResultCard';
import { clearCollection } from '../redux/features/collectionSlice';

const CollectionPage = () => {
  const dispatch = useDispatch();
  const collectionItems = useSelector((store) => store.collection.items);

  const handleClearAll = () => {
    dispatch(clearCollection());
    toast.error('Collection cleared');
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center my-8">
        <h2 className="text-2xl font-bold">My Saved Media</h2>
        {collectionItems.length > 0 && (
          <button
            onClick={handleClearAll}
            className="bg-indigo-500 hover:bg-indigo-700 cursor-pointer dark:bg-indigo-700 hover:dark:bg-indigo-800 text-white px-4 py-2 rounded-lg font-semibold transition active:scale-95"
          >
            Clear All
          </button>
        )}
      </div>

      {collectionItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 border border-dashed border-slate-700 rounded-2xl ">
          <p className="text-slate-400">You haven't saved any media yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collectionItems.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CollectionPage;
