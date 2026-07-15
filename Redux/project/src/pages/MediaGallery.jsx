import { useState } from 'react';
import { useMedia } from '../hooks/useMedia';

export default function MediaGallery() {
  const [searchInput, setSearchInput] = useState('');
  // Destructure the searchMedia function from our hook
  const { photos, videos, loading, error, searchMedia } = useMedia();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      searchMedia(searchInput); // Fetches matching query
    } else {
      searchMedia(''); // Resets to random/popular feed
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search photos and videos (e.g., 'nature', 'cyberpunk')..."
          className="flex-1 px-4 py-2 border rounded-lg bg-gray-800 text-white border-gray-700"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition"
        >
          Search
        </button>
      </form>

      {/* Status Indicators */}
      {loading && <p className="text-gray-400">Loading media...</p>}
      {error && <p className="text-red-400">Error: {error}</p>}

      {/* Results Display */}
      {!loading && !error && (
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Photos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {photos?.map((photo) => (
                <img
                  key={photo.id}
                  src={photo.urls?.small || ''}
                  alt={photo.alt_description || 'Unsplash photo'}
                  className="w-full h-64 object-cover rounded-lg bg-gray-800"
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-4">Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {videos?.map((video) => {
                const videoSrc = video?.video_files?.[0]?.link;
                if (!videoSrc) return null; // Skip rendering broken video boxes

                return (
                  <video
                    key={video.id}
                    controls
                    poster={video.image}
                    className="w-full h-64 object-cover rounded-lg bg-black"
                  >
                    <source src={videoSrc} type="video/mp4" />
                  </video>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
