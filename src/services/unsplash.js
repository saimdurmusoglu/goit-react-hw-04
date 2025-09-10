import axios from 'axios';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const api = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
  params: { per_page: 12, orientation: 'landscape' },
});

export default async function searchPhotos(query, page = 1) {
  const { data } = await api.get('/search/photos', { params: { query, page } });
  return data;
}
