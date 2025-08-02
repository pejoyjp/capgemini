import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiService from '../../services/api';
import Card from '../../components/Card';
import Pagination from '../../components/Pagination';
import SearchBar from '../../components/SearchBar';
import Loading from '../../components/Loading';

function Planets() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearching, setIsSearching] = useState(false);

  const fetchPlanets = async (page = 1, search = '') => {
    try {
      setLoading(true);
      const data = await apiService.getPlanets(page, search);
      setPlanets(data.results || []);
      setTotalPages(Math.ceil(data.count / 10) || 1);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch planets data');
      console.error('Error fetching planets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const page = parseInt(searchParams.get('page')) || 1;
    const search = searchParams.get('search') || '';
    setSearchTerm(search);
    setIsSearching(!!search);
    fetchPlanets(page, search);
  }, [searchParams]);

  const handleSearch = async (search) => {
    setSearchTerm(search);
    setIsSearching(!!search);
    const newParams = new URLSearchParams();
    if (search) {
      newParams.set('search', search);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = async (page) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', page.toString());
    setSearchParams(newParams);
  };

  const planetFields = [
    { key: 'climate', label: 'Climate' },
    { key: 'terrain', label: 'Terrain' },
    { key: 'population', label: 'Population' },
    { key: 'diameter', label: 'Diameter' },
    { key: 'gravity', label: 'Gravity' },
    { key: 'orbital_period', label: 'Orbital Period' },
    { key: 'rotation_period', label: 'Rotation Period' }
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
          onClick={() => fetchPlanets(1, '')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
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
Star Wars Planets
      </h1>
      
      <SearchBar 
        onSearch={handleSearch}
        placeholder="Search planets..."
        disabled={loading}
      />

      {loading ? (
        <Loading message="Loading planets..." />
      ) : (
        <>
          {planets.length === 0 ? (
            <div style={{ 
              textAlign: 'center',
              padding: '60px 20px',
              color: '#6c757d'
            }}>
              <h3>No planets found</h3>
              <p>Please try different search terms</p>
            </div>
          ) : (
            <>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                gap: '25px',
                marginBottom: '30px'
              }}>
                {planets.map((planet) => (
                  <Card
                    key={planet.uid}
                    item={planet}
                    type="planets"
                    fields={planetFields}
                    linkPath={`/planets/${planet.uid}`}
                  />
                ))}
              </div>
              
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Planets;