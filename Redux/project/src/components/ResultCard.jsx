import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  addToCollection,
  removeFromCollection,
} from '../redux/features/collectionSlice';

const ResultCard = ({ item }) => {
  const videoRef = useRef(null);
  const dispatch = useDispatch();

  const collectionItems = useSelector((store) => store.collection.items);
  const isSaved = collectionItems.some((savedItem) => savedItem.id === item.id);

  const saveToCollection = (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    if (isSaved) {
      dispatch(removeFromCollection(item));
      toast.error('Removed from collection');
    } else {
      dispatch(addToCollection(item));
      toast.success('Saved to collection');
    }
  };

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) {
      video.src = item.src;
      video.load();
    }
    video.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
  };

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/50 aspect-4/3 shadow-md hover:shadow-xl hover:shadow-indigo-500/20 hover:-translate-y-1 transition-all duration-500"
    >
      {item.type === 'image' ? (
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={item.thumbnail}
          alt={item.title || 'Media thumbnail'}
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          poster={item.thumbnail}
          muted
          loop
          playsInline
          preload="metadata"
          controls
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => {
            if (e.target.tagName === 'VIDEO') e.stopPropagation();
          }}
        />
      )}

      <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-b from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-3">
        <h3 className="text-white text-sm font-medium drop-shadow-md truncate max-w-[70%]">
          {item.title || 'Untitled'}
        </h3>

        <button
          onClick={(e) => saveToCollection(e, item)}
          className={`z-10 shrink-0 cursor-pointer ${isSaved ? 'bg-indigo-500 ' : 'bg-white/10'}backdrop-blur-md border border-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm transition-all duration-300 active:scale-95 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1.25 group-hover:translate-y-0`}
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>

      <div
        className={`absolute right-2 ${item.type === 'image' ? 'bottom-4' : 'bottom-15 transform -translate-y-1/2'} bg-black/60 backdrop-blur-sm border border-white/10 text-white/90 text-[10px] tracking-wider px-2.5 py-1 rounded-md font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300`}
      >
        {item.type === 'image' ? 'CLICK TO VIEW HD' : 'HOVER TO PLAY'}
      </div>
    </a>
  );
};

export default ResultCard;
