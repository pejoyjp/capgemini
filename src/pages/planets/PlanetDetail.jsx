import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import { colors, spacing, fontSize, borderRadius, cardStyles, buttonStyles, layoutStyles } from '../../styles/shadcn';

function PlanetDetail() {
    const { id } = useParams();
    const [planet, setPlanet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [residents, setResidents] = useState([]);
    const [films, setFilms] = useState([]);

    useEffect(() => {
        const fetchPlanet = async () => {
            try {
                setLoading(true);
                const result = await api.getPlanetDetail(id);
                setPlanet(result);
                
                if (result.residents && result.residents.length > 0) {
                    const residentPromises = result.residents.map(residentUrl => {
                        const residentId = residentUrl.split('/').filter(Boolean).pop();
                        return api.getPersonDetail(residentId);
                    });
                    const residentData = await Promise.all(residentPromises);
                    setResidents(residentData.map(resident => resident.name || 'Unknown'));
                }
                
                if (result.films && result.films.length > 0) {
                    const filmPromises = result.films.map(filmUrl => {
                        const filmId = filmUrl.split('/').filter(Boolean).pop();
                        return api.getFilmDetail(filmId);
                    });
                    const filmData = await Promise.all(filmPromises);
                    setFilms(filmData.map(film => film.title || 'Unknown'));
                }
                
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPlanet();
    }, [id]);

    if (loading) return <Loading message="Loading planet details..." />;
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
    if (!planet) return (
        <div style={{ 
            ...layoutStyles.container,
            padding: spacing[8],
            textAlign: 'center',
            color: colors.mutedForeground
        }}>
            <h2 style={{ fontSize: fontSize.xl[0] }}>Planet not found</h2>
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
                to="/planets" 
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
                ← Back to Planets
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
                    <h1 style={{ 
                        margin: 0,
                        color: colors.foreground,
                        fontSize: fontSize['3xl'][0],
                        fontWeight: '700',
                        lineHeight: fontSize['3xl'][1].lineHeight
                    }}>{planet.name}</h1>
                    <div style={{
                        padding: `${spacing[2]} ${spacing[4]}`,
                        backgroundColor: colors.primary,
                        color: colors.primaryForeground,
                        borderRadius: borderRadius.full,
                        fontSize: fontSize.sm[0],
                        fontWeight: '500'
                    }}>
                        Planet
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
                        }}>Physical Characteristics</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Diameter', value: `${planet.diameter} km` },
                                { label: 'Rotation Period', value: `${planet.rotation_period} hours` },
                                { label: 'Orbital Period', value: `${planet.orbital_period} days` },
                                { label: 'Gravity', value: planet.gravity },
                                { label: 'Terrain', value: planet.terrain }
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
                                        maxWidth: '60%'
                                    }}>{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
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
                        }}>Environmental Information</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Climate', value: planet.climate },
                                { label: 'Surface Water', value: `${planet.surface_water}%` },
                                { label: 'Population', value: planet.population }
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
                                        fontWeight: '400'
                                    }}>{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: spacing[8]
                }}>
                    {residents.length > 0 && (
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
                            }}>Notable Residents</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {residents.map((resident, index) => (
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
                                        }}>{resident}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {films.length > 0 && (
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
                            }}>Appears in Films</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {films.map((film, index) => (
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
                                        }}>{film}</span>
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

export default PlanetDetail;