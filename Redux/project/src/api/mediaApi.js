import axios from 'axios';

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_ACCESS_KEY;
const UNSPLASH_BASE_URL = 'https://api.unsplash.com';
const PEXELS_BASE_URL = 'https://api.pexels.com/videos';

export const fetchUnsplashPhotos = async (query = '', count = 12, page = 1) => {
  const response = await axios.get(`${UNSPLASH_BASE_URL}/search/photos`, {
    params: {
      query: query,
      per_page: count,
      orientation: 'landscape',
      page,
    },
    headers: {
      Authorization: `Client-ID ${UNSPLASH_KEY}`,
    },
  });

  return response.data.results;
};

export const fetchPexelsVideos = async (query = '', count = 12, page = 1) => {
  const response = await axios.get(`${PEXELS_BASE_URL}/search`, {
    params: {
      query: query,
      per_page: count,
      orientation: 'landscape',
      page,
    },
    headers: {
      Authorization: PEXELS_KEY,
    },
  });

  return response.data.videos;
};
