
import axios from 'axios';

const unsplashClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
  },
});

const pexelsClient = axios.create({
  baseURL: 'https://api.pexels.com/videos',
  headers: {
    Authorization: import.meta.env.VITE_PEXELS_ACCESS_KEY,
  },
});

export const fetchUnsplashPhotos = async (query = '', count = 10) => {
  if (query.trim()) {
    // Unsplash Search API returns an object: { total, total_pages, results: [...] }
    const response = await unsplashClient.get('/search/photos', {
      params: { query, per_page: count, orientation: 'landscape' },
    });
    return response.data.results;
  } else {
    // Unsplash Random API returns an array directly: [...]
    const response = await unsplashClient.get('/photos/random', {
      params: { orientation: 'landscape', count },
    });
    return response.data;
  }
};

export const fetchPexelsVideos = async (query = '', perPage = 10) => {
  const endpoint = query.trim() ? '/search' : '/popular';
  const params = query.trim()
    ? { query, per_page: perPage }
    : { per_page: perPage };

  // Both Pexels endpoints return { videos: [...] }
  const response = await pexelsClient.get(endpoint, { params });
  return response.data.videos;
};
