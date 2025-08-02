import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiService from '../../services/api';
import Card from '../../components/Card';
import Pagination from '../../components/Pagination';
import SearchBar from '../../components/SearchBar';
import Loading from '../../components/Loading';
import { colors, spacing, fontSize, layoutStyles, buttonStyles } from '../../styles/shadcn';

function People() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearching, setIsSearching] = useState(false);

  const fetchPeople = async (page = 1, search = '') => {
    try {
      setLoading(true);
      const data = await apiService.getPeople(page, search);
      setPeople(data.results || []);
      setTotalPages(Math.ceil(data.count / 10) || 1);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch people data');
      console.error('Error fetching people:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const page = parseInt(searchParams.get('page')) || 1;
    const search = searchParams.get('search') || '';
    setSearchTerm(search);
    setIsSearching(!!search);
    fetchPeople(page, search);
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

  const peopleFields = [
    { key: 'height', label: 'Height' },
    { key: 'mass', label: 'Mass' },
    { key: 'hair_color', label: 'Hair Color' },
    { key: 'skin_color', label: 'Skin Color' },
    { key: 'eye_color', label: 'Eye Color' },
    { key: 'birth_year', label: 'Birth Year' },
    { key: 'gender', label: 'Gender' }
  ];

  if (error) {
    return (
      <div style={{ 
        padding: spacing[5], 
        textAlign: 'center',
        color: colors.destructive
      }}>
        <h2>Error</h2>
        <p>{error}</p>
        <button 
          onClick={() => fetchPeople(1, '')}
          style={{
            ...buttonStyles.base,
            ...buttonStyles.variants.default,
            ...buttonStyles.sizes.default
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      ...layoutStyles.container,
      padding: spacing[5],
      minHeight: 'calc(100vh - 4rem)'
    }}>
      <h1 style={{ 
        textAlign: 'center',
        color: colors.foreground,
        marginBottom: spacing[8],
        fontSize: fontSize['4xl'][0],
        fontWeight: '700',
        lineHeight: fontSize['4xl'][1].lineHeight,
        letterSpacing: '-0.025em'
      }}>
        Star Wars Characters
      </h1>
      
      <SearchBar 
        onSearch={handleSearch}
        placeholder="Search characters..."
        disabled={loading}
      />

      {loading ? (
        <Loading message="Loading characters..." />
      ) : (
        <>
          {people.length === 0 ? (
            <div style={{ 
              textAlign: 'center',
              padding: `${spacing[16]} ${spacing[5]}`,
              color: colors.mutedForeground
            }}>
              <h3 style={{ 
                fontSize: fontSize.lg[0],
                fontWeight: '600',
                marginBottom: spacing[2]
              }}>No characters found</h3>
              <p style={{ 
                fontSize: fontSize.sm[0],
                color: colors.mutedForeground
              }}>Please try different search terms</p>
            </div>
          ) : (
            <>
              <div style={{ 
                ...layoutStyles.grid,
                marginBottom: spacing[8]
              }}>
                {people.map((person) => (
                  <Card
                    key={person.uid}
                    item={person}
                    type="people"
                    fields={peopleFields}
                    linkPath={`/people/${person.uid}`}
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

export default People;