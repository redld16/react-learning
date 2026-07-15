import { useSelector } from 'react-redux';

const ResultCard = () => {
  const { results } = useSelector((store) => store.search);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {results.map((item) => (
        <div
          key={item.id}
          style={{ contentVisibility: 'auto' }}
          className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 aspect-4/3 shadow-sm hover:shadow-indigo-500/10 transition-all duration-300"
        >
          {item.type === 'image' ? (
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              src={item.src}
              alt={item.title || 'Unsplash Image'}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <video
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              src={item.src}
              poster={item.thumbnail}
              controls
              muted
              loading="lazy"
              preload="none"
            />
          )}

          <div className="absolute inset-0 bg-linear-to-tl from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
      ))}
    </div>
  );
};

export default ResultCard;
