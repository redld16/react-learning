import axios from 'axios';

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_ACCESS_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_ACCESS_KEY;
const UNSPLASH_BASE_URL = 'https://api.unsplash.com';
const PEXELS_BASE_URL = 'https://api.pexels.com/videos';
const GIPHY_BASE_URL = 'https://api.giphy.com/v1/gifs';

const getDeviceOrientation = () => {
  return window.innerWidth < 768 ? 'portrait' : 'landscape';
};

export const fetchGiphyGifs = async (query = '', count = 12, page = 1) => {
  const response = await axios.get(`${GIPHY_BASE_URL}/search`, {
    params: {
      api_key: GIPHY_KEY,
      q: query,
      limit: count,
      offset: (page - 1) * count,
    },
  });

  return response.data.data;
};

export const fetchUnsplashPhotos = async (query = '', count = 12, page = 1) => {
  const response = await axios.get(`${UNSPLASH_BASE_URL}/search/photos`, {
    params: {
      query: query,
      per_page: count,
      orientation: getDeviceOrientation(),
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
      orientation: getDeviceOrientation(),
      page,
    },
    headers: {
      Authorization: PEXELS_KEY,
    },
  });

  return response.data.videos;
};
