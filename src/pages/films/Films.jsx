import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiService from '../../services/api';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import Loading from '../../components/Loading';

function Films() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const fetchFilms = async (search = '') => {
    try {
      setLoading(true);
      const data = await apiService.getFilms(search);
      const sortedFilms = (data.results || []).sort((a, b) => {
        return (a.episode_id || 0) - (b.episode_id || 0);
      });
      setFilms(sortedFilms);
    } catch (err) {
      setError('Failed to fetch films data');
      console.error('Error fetching films:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const search = searchParams.get('search') || '';
    setSearchTerm(search);
    setIsSearching(!!search);
    fetchFilms(search);
  }, [searchParams]);

  const handleSearch = async (search) => {
    setSearchTerm(search);
    setIsSearching(!!search);
    const newParams = new URLSearchParams();
    if (search) {
      newParams.set('search', search);
    }
    setSearchParams(newParams);
  };

  const filmFields = [
    { key: 'episode_id', label: 'Episode' },
    { key: 'director', label: 'Director' },
    { key: 'producer', label: 'Producer' },
    { key: 'release_date', label: 'Release Date' }
  ];

  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        color: '#dc3545'
      }}>
        <h2>Error</h2>
        <p>{error}</p>
        <button 
          onClick={() => fetchFilms('')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ffc107',
            color: '#212529',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h1 style={{ 
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>
Star Wars Films
      </h1>
      
      <SearchBar 
        onSearch={handleSearch}
        placeholder="Search films..."
        disabled={loading}
      />

      {loading ? (
        <Loading message="Loading films..." />
      ) : (
        <>
          {films.length === 0 ? (
            <div style={{ 
              textAlign: 'center',
              padding: '60px 20px',
              color: '#6c757d'
            }}>
              <h3>No films found</h3>
              <p>Please try different search terms</p>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
              gap: '25px',
              marginBottom: '30px'
            }}>
              {films.map((film) => (
                <Card
                  key={film.uid}
                  item={film}
                  type="films"
                  fields={filmFields}
                  linkPath={`/films/${film.uid}`}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Films;