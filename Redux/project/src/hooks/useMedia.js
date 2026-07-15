import { useCallback, useEffect, useState } from 'react';
import { fetchPexelsVideos, fetchUnsplashPhotos } from '../api/mediaService';

export function useMedia(initialQuery = '') {
  const [photos, setPhotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true); // Initialized to true for initial mount
  const [error, setError] = useState(null);

  // 1. Manual search trigger (used by buttons/inputs later)
  const searchMedia = useCallback(async (searchQuery = '') => {
    setLoading(true);
    setError(null);
    try {
      const [photosData, videosData] = await Promise.all([
        fetchUnsplashPhotos(searchQuery),
        fetchPexelsVideos(searchQuery),
      ]);
      setPhotos(photosData);
      setVideos(videosData);
    } catch (err) {
      setError(err.message || 'Failed to fetch media');
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Initial mount synchronization
  useEffect(() => {
    let isMounted = true;

    const fetchInitialData = async () => {
      try {
        // No synchronous setLoading(true) needed here since useState(true) handles it
        const [photosData, videosData] = await Promise.all([
          fetchUnsplashPhotos(initialQuery),
          fetchPexelsVideos(initialQuery),
        ]);

        if (isMounted) {
          setPhotos(photosData);
          setVideos(videosData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          const errorMessage =
            err.response?.data?.errors?.[0] ||
            err.response?.data?.error ||
            err.message ||
            'Failed to fetch media';
          setError(errorMessage);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchInitialData();

    return () => {
      isMounted = false;
    };
  }, [initialQuery]);

  return { photos, videos, loading, error, searchMedia };
}
