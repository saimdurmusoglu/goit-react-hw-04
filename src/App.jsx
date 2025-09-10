import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import ImageGallery from './components/ImageGallery/ImageGallery.jsx';
import ImageCard from './components/ImageCard/ImageCard.jsx';
import Loader from './components/Loader/Loader.jsx';
import ErrorMessage from './components/ErrorMessage/ErrorMessage.jsx';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn.jsx';
import ImageModal from './components/ImageModal/ImageModal.jsx';
import searchPhotos from './services/unsplash.js';

export default function App() {
  const [query, setQuery] = useState('');
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!query) return;
      setLoading(true);
      setError('');
      try {
        const data = await searchPhotos(query, page);
        setImages(prev => {
          const merged = page === 1 ? data.results : [...prev, ...data.results];
          const uniq = Array.from(new Map(merged.map(p => [p.id, p])).values());
          return uniq;
        });
        setTotalPages(data.total_pages || 0);
      } catch (e) {
        setError('Görseller yüklenemedi. Daha sonra tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [query, page]);

  const handleSearch = newQuery => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
  };

  const hasImages = images.length > 0;
  const hasMore = page < totalPages;

  return (
    <div>
      <SearchBar onSubmit={handleSearch} />

      <main className="container">
        {error ? (
          <ErrorMessage message={error} />
        ) : (
          <>
            <ImageGallery images={images} onSelect={img => setSelected(img)} />
            {loading && <Loader />}
            {hasImages && hasMore && (
              <LoadMoreBtn
                onClick={() => setPage(p => p + 1)}
                disabled={loading}
              />
            )}
          </>
        )}
      </main>

      <ImageModal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        image={selected}
      />
    </div>
  );
}
