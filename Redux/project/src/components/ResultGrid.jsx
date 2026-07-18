import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchGiphyGifs,
  fetchPexelsVideos,
  fetchUnsplashPhotos,
} from '../api/mediaApi';
import {
  appendResults,
  incrementPage,
  setError,
  setLoading,
  setResults,
} from '../redux/features/searchSlice';
import ResultCard from './ResultCard';

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error, page } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    const getData = async () => {
      if (!query.trim()) return;
      try {
        dispatch(setLoading(true));

        let data;
        if (activeTab === 'photos') {
          let res = await fetchUnsplashPhotos(query, 12, page);
          data = res.map((item) => ({
            id: item.id,
            type: 'image',
            title: item.alt_description,
            thumbnail: item.urls?.small,
            src: item.urls?.full,
            url: item.links?.html,
          }));
        } else if (activeTab === 'videos') {
          let res = await fetchPexelsVideos(query, 12, page);
          data = res.map((item) => ({
            id: item.id,
            type: 'video',
            title: item.user?.name || 'video',
            thumbnail: item.image,
            src: item.video_files?.[0]?.link,
            url: item.url,
          }));
        } else if (activeTab === 'gifs') {
          let res = await fetchGiphyGifs(query, 12, page);
          console.log(res);
          data = res.map((item) => ({
            id: item.id,
            type: item.type || 'gif',
            title: item.title,
            thumbnail: item.images?.downsized?.url,
            src: item.images?.downsized_large?.url,
            url: item.url,
          }));
        }

        if (page === 1) {
          dispatch(setResults(data));
        } else {
          dispatch(appendResults(data));
        }
      } catch (err) {
        dispatch(setError(err.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    getData();
  }, [query, activeTab, page, dispatch]);
  return (
    <div className="min-h-100px w-full mt-8 flex flex-col items-center">
      {error && (
        <div className="w-full flex flex-col items-center justify-center h-64 bg-red-500/10 border border-red-500/20 rounded-2xl mb-8">
          <p className="text-red-400 font-semibold">{error}</p>
        </div>
      )}

      {!error && results.length > 0 && (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {results.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {loading && page === 1 && (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-slate-400 font-medium animate-pulse">
            Fetching media...
          </p>
        </div>
      )}

      {!loading && !error && results.length === 0 && query && (
        <div className="flex items-center justify-center h-64 w-full">
          <p className="text-slate-500">No results found for "{query}".</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <button
          onClick={() => dispatch(incrementPage())}
          className="bg-slate-800 hover:bg-indigo-700 text-slate-200 border border-slate-700 font-semibold px-8 py-3 mb-4 rounded-full transition-all active:scale-95 shadow-sm cursor-pointer"
        >
          Load More
        </button>
      )}

      {loading && page > 1 && (
        <div className="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin my-4" />
      )}
    </div>
  );
};

export default ResultGrid;
