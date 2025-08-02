import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import { colors, spacing, fontSize, borderRadius, cardStyles, buttonStyles, layoutStyles } from '../../styles/shadcn';

function FilmDetail() {
    const { id } = useParams();
    const [film, setFilm] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [characters, setCharacters] = useState([]);
    const [planets, setPlanets] = useState([]);
    const [starships, setStarships] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [species, setSpecies] = useState([]);

    useEffect(() => {
        const fetchFilm = async () => {
            try {
                setLoading(true);
                const result = await api.getFilmDetail(id);
                setFilm(result);
                
                if (result.characters && result.characters.length > 0) {
                    const characterPromises = result.characters.slice(0, 5).map(url => {
                        const id = url.split('/').filter(Boolean).pop();
                        return api.getPersonDetail(id);
                    });
                    const characterData = await Promise.all(characterPromises);
                    setCharacters(characterData.map(char => char.name || 'Unknown'));
                }
                
                if (result.planets && result.planets.length > 0) {
                    const planetPromises = result.planets.slice(0, 5).map(url => {
                        const id = url.split('/').filter(Boolean).pop();
                        return api.getPlanetDetail(id);
                    });
                    const planetData = await Promise.all(planetPromises);
                    setPlanets(planetData.map(planet => planet.name || 'Unknown'));
                }
                
                if (result.starships && result.starships.length > 0) {
                    const starshipPromises = result.starships.slice(0, 5).map(url => {
                        const id = url.split('/').filter(Boolean).pop();
                        return api.getStarshipDetail(id);
                    });
                    const starshipData = await Promise.all(starshipPromises);
                    setStarships(starshipData.map(ship => ship.name || 'Unknown'));
                }
                
                if (result.vehicles && result.vehicles.length > 0) {
                    const vehiclePromises = result.vehicles.slice(0, 5).map(url => {
                        const id = url.split('/').filter(Boolean).pop();
                        return api.getVehicleDetail(id);
                    });
                    const vehicleData = await Promise.all(vehiclePromises);
                    setVehicles(vehicleData.map(vehicle => vehicle.name || 'Unknown'));
                }
                
                if (result.species && result.species.length > 0) {
                    const speciesPromises = result.species.slice(0, 5).map(url => {
                        const id = url.split('/').filter(Boolean).pop();
                        return api.getSpeciesDetail(id);
                    });
                    const speciesData = await Promise.all(speciesPromises);
                    setSpecies(speciesData.map(spec => spec.name || 'Unknown'));
                }
                
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchFilm();
    }, [id]);

    if (loading) return <Loading message="Loading film details..." />;
    if (error) return (
        <div style={{ 
            ...layoutStyles.container,
            padding: spacing[8],
            textAlign: 'center',
            color: colors.destructive
        }}>
            <h2 style={{ fontSize: fontSize.xl[0], marginBottom: spacing[4] }}>Error</h2>
            <p>{error}</p>
        </div>
    );
    if (!film) return (
        <div style={{ 
            ...layoutStyles.container,
            padding: spacing[8],
            textAlign: 'center',
            color: colors.mutedForeground
        }}>
            <h2 style={{ fontSize: fontSize.xl[0] }}>Film not found</h2>
        </div>
    );

    return (
        <div style={{ 
            ...layoutStyles.container,
            maxWidth: '900px',
            padding: spacing[6],
            minHeight: 'calc(100vh - 4rem)'
        }}>
            <Link 
                to="/films" 
                style={{
                    ...buttonStyles.base,
                    ...buttonStyles.variants.outline,
                    ...buttonStyles.sizes.default,
                    marginBottom: spacing[6],
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: spacing[2]
                }}
            >
                ← Back to Films
            </Link>
            
            <div style={{
                ...cardStyles.base,
                padding: spacing[8],
                marginBottom: spacing[6]
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: spacing[8],
                    paddingBottom: spacing[6],
                    borderBottom: `2px solid ${colors.border}`
                }}>
                    <div>
                        <h1 style={{ 
                            margin: 0,
                            color: colors.foreground,
                            fontSize: fontSize['3xl'][0],
                            fontWeight: '700',
                            lineHeight: fontSize['3xl'][1].lineHeight
                        }}>{film.title}</h1>
                        <h3 style={{ 
                            margin: `${spacing[2]} 0 0 0`,
                            color: colors.mutedForeground,
                            fontSize: fontSize.lg[0],
                            fontWeight: '500'
                        }}>Episode {film.episode_id}</h3>
                    </div>
                    <div style={{
                        padding: `${spacing[2]} ${spacing[4]}`,
                        backgroundColor: colors.primary,
                        color: colors.primaryForeground,
                        borderRadius: borderRadius.full,
                        fontSize: fontSize.sm[0],
                        fontWeight: '500'
                    }}>
                        Film
                    </div>
                </div>
                
                <div style={{ marginBottom: spacing[8] }}>
                    <h3 style={{
                        margin: `0 0 ${spacing[4]} 0`,
                        color: colors.foreground,
                        fontSize: fontSize.lg[0],
                        fontWeight: '600'
                    }}>Opening Crawl</h3>
                    <div style={{ 
                        backgroundColor: colors.muted,
                        padding: spacing[6],
                        borderRadius: borderRadius.lg,
                        border: `1px solid ${colors.border}`,
                        fontStyle: 'italic',
                        whiteSpace: 'pre-wrap',
                        lineHeight: '1.6',
                        fontSize: fontSize.sm[0],
                        color: colors.foreground
                    }}>
                        {film.opening_crawl}
                    </div>
                </div>
                
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: spacing[8], 
                    marginBottom: spacing[8] 
                }}>
                    <div style={{
                        padding: spacing[6],
                        backgroundColor: colors.muted,
                        borderRadius: borderRadius.lg,
                        border: `1px solid ${colors.border}`
                    }}>
                        <h3 style={{
                            margin: `0 0 ${spacing[4]} 0`,
                            color: colors.foreground,
                            fontSize: fontSize.lg[0],
                            fontWeight: '600'
                        }}>Production Information</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Director', value: film.director },
                                { label: 'Producer', value: film.producer },
                                { label: 'Release Date', value: film.release_date }
                            ].map(({ label, value }) => (
                                <div key={label} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: `${spacing[2]} 0`,
                                    borderBottom: `1px solid ${colors.border}`
                                }}>
                                    <span style={{
                                        color: colors.mutedForeground,
                                        fontSize: fontSize.sm[0],
                                        fontWeight: '500'
                                    }}>{label}:</span>
                                    <span style={{
                                        color: colors.foreground,
                                        fontSize: fontSize.sm[0],
                                        fontWeight: '400',
                                        textAlign: 'right',
                                        maxWidth: '60%',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                    }}>{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {characters.length > 0 && (
                        <div style={{
                            padding: spacing[6],
                            backgroundColor: colors.muted,
                            borderRadius: borderRadius.lg,
                            border: `1px solid ${colors.border}`
                        }}>
                            <h3 style={{
                                margin: `0 0 ${spacing[4]} 0`,
                                color: colors.foreground,
                                fontSize: fontSize.lg[0],
                                fontWeight: '600'
                            }}>Main Characters</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {characters.map((character, index) => (
                                    <div key={index} style={{ 
                                        padding: spacing[3],
                                        backgroundColor: colors.background,
                                        borderRadius: borderRadius.md,
                                        border: `1px solid ${colors.border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: spacing[2]
                                    }}>
                                        <div style={{
                                            width: '6px',
                                            height: '6px',
                                            backgroundColor: colors.primary,
                                            borderRadius: '50%'
                                        }}></div>
                                        <span style={{
                                            color: colors.foreground,
                                            fontSize: fontSize.sm[0],
                                            fontWeight: '500'
                                        }}>{character}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: spacing[8]
                }}>
                    {planets.length > 0 && (
                        <div style={{
                            padding: spacing[6],
                            backgroundColor: colors.muted,
                            borderRadius: borderRadius.lg,
                            border: `1px solid ${colors.border}`
                        }}>
                            <h3 style={{
                                margin: `0 0 ${spacing[4]} 0`,
                                color: colors.foreground,
                                fontSize: fontSize.lg[0],
                                fontWeight: '600'
                            }}>Planets</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {planets.map((planet, index) => (
                                    <div key={index} style={{ 
                                        padding: spacing[3],
                                        backgroundColor: colors.background,
                                        borderRadius: borderRadius.md,
                                        border: `1px solid ${colors.border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: spacing[2]
                                    }}>
                                        <div style={{
                                            width: '6px',
                                            height: '6px',
                                            backgroundColor: colors.primary,
                                            borderRadius: '50%'
                                        }}></div>
                                        <span style={{
                                            color: colors.foreground,
                                            fontSize: fontSize.sm[0],
                                            fontWeight: '500'
                                        }}>{planet}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {(starships.length > 0 || vehicles.length > 0 || species.length > 0) && (
                        <div style={{
                            padding: spacing[6],
                            backgroundColor: colors.muted,
                            borderRadius: borderRadius.lg,
                            border: `1px solid ${colors.border}`
                        }}>
                            <h3 style={{
                                margin: `0 0 ${spacing[4]} 0`,
                                color: colors.foreground,
                                fontSize: fontSize.lg[0],
                                fontWeight: '600'
                            }}>Vehicles & Starships</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {starships.map((ship, index) => (
                                    <div key={`ship-${index}`} style={{ 
                                        padding: spacing[3],
                                        backgroundColor: colors.background,
                                        borderRadius: borderRadius.md,
                                        border: `1px solid ${colors.border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: spacing[2]
                                    }}>
                                        <span style={{ fontSize: fontSize.sm[0] }}>🚀</span>
                                        <span style={{
                                            color: colors.foreground,
                                            fontSize: fontSize.sm[0],
                                            fontWeight: '500'
                                        }}>{ship}</span>
                                    </div>
                                ))}
                                {vehicles.map((vehicle, index) => (
                                    <div key={`vehicle-${index}`} style={{ 
                                        padding: spacing[3],
                                        backgroundColor: colors.background,
                                        borderRadius: borderRadius.md,
                                        border: `1px solid ${colors.border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: spacing[2]
                                    }}>
                                        <span style={{ fontSize: fontSize.sm[0] }}>🚗</span>
                                        <span style={{
                                            color: colors.foreground,
                                            fontSize: fontSize.sm[0],
                                            fontWeight: '500'
                                        }}>{vehicle}</span>
                                    </div>
                                ))}
                                {species.map((specie, index) => (
                                    <div key={`species-${index}`} style={{ 
                                        padding: spacing[3],
                                        backgroundColor: colors.background,
                                        borderRadius: borderRadius.md,
                                        border: `1px solid ${colors.border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: spacing[2]
                                    }}>
                                        <span style={{ fontSize: fontSize.sm[0] }}>🧬</span>
                                        <span style={{
                                            color: colors.foreground,
                                            fontSize: fontSize.sm[0],
                                            fontWeight: '500'
                                        }}>{specie}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default FilmDetail;