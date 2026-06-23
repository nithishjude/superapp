import axios from 'axios';

const BASE_URL = 'https://www.omdbapi.com/';
const DEFAULT_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const searchMovies = async (query, customKey = '') => {
  const key = customKey || DEFAULT_API_KEY;
  try {
    const res = await axios.get(BASE_URL, {
      params: { s: query, type: 'movie', apikey: key },
    });
    if (res.data.Response === 'False') {
      throw new Error(res.data.Error || 'No results found');
    }
    return res.data.Search || [];
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.Error || 'Failed to search movies');
    }
    throw err;
  }
};

export const fetchMovieDetails = async (imdbID, customKey = '') => {
  const key = customKey || DEFAULT_API_KEY;
  try {
    const res = await axios.get(BASE_URL, {
      params: { i: imdbID, plot: 'full', apikey: key },
    });
    if (res.data.Response === 'False') {
      throw new Error(res.data.Error || 'Movie not found');
    }
    return res.data;
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.Error || 'Failed to fetch movie details');
    }
    throw err;
  }
};
