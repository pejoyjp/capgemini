import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiService from '../../services/api';
import Card from '../../components/Card';
import Pagination from '../../components/Pagination';
import SearchBar from '../../components/SearchBar';
import Loading from '../../components/Loading';

function Starships() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearching, setIsSearching] = useState(false);

  const fetchStarships = async (page = 1, search = '') => {
    try {
      setLoading(true);
      const data = await apiService.getStarships(page, search);
      setStarships(data.results || []);
      setTotalPages(Math.ceil(data.count / 10) || 1);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch starships data');
      console.error('Error fetching starships:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const page = parseInt(searchParams.get('page')) || 1;
    const search = searchParams.get('search') || '';
    setSearchTerm(search);
    setIsSearching(!!search);
    fetchStarships(page, search);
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

  const starshipFields = [
    { key: 'model', label: 'Model' },
    { key: 'manufacturer', label: 'Manufacturer' },
    { key: 'cost_in_credits', label: 'Cost in Credits' },
    { key: 'length', label: 'Length' },
    { key: 'max_atmosphering_speed', label: 'Max Speed' },
    { key: 'crew', label: 'Crew' },
    { key: 'passengers', label: 'Passengers' },
    { key: 'cargo_capacity', label: 'Cargo Capacity' },
    { key: 'consumables', label: 'Consumables' },
    { key: 'hyperdrive_rating', label: 'Hyperdrive Rating' },
    { key: 'MGLT', label: 'MGLT' },
    { key: 'starship_class', label: 'Starship Class' }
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
          onClick={() => fetchStarships(1, '')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6f42c1',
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
Star Wars Starships
      </h1>
      
      <SearchBar 
        onSearch={handleSearch}
        placeholder="Search starships..."
        disabled={loading}
      />

      {loading ? (
        <Loading message="Loading starships..." />
      ) : (
        <>
          {starships.length === 0 ? (
            <div style={{ 
              textAlign: 'center',
              padding: '60px 20px',
              color: '#6c757d'
            }}>
              <h3>No starships found</h3>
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
                {starships.map((starship) => (
                  <Card
                    key={starship.uid}
                    item={starship}
                    type="starships"
                    fields={starshipFields}
                    linkPath={`/starships/${starship.uid}`}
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

export default Starships;