import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import { colors, spacing, fontSize, borderRadius, cardStyles, buttonStyles, layoutStyles } from '../../styles/shadcn';

function StarshipDetail() {
    const { id } = useParams();
    const [starship, setStarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pilots, setPilots] = useState([]);
    const [films, setFilms] = useState([]);

    useEffect(() => {
        const fetchStarship = async () => {
            try {
                setLoading(true);
                const result = await api.getStarshipDetail(id);
                setStarship(result);
                
                if (result.pilots && result.pilots.length > 0) {
                    const pilotPromises = result.pilots.map(url => {
                        const pilotId = url.split('/').filter(Boolean).pop();
                        return api.getPersonDetail(pilotId);
                    });
                    const pilotData = await Promise.all(pilotPromises);
                    setPilots(pilotData.map(pilot => pilot.name || 'Unknown'));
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

        fetchStarship();
    }, [id]);

    if (loading) return <Loading message="Loading starship details..." />;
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
    if (!starship) return (
        <div style={{ 
            ...layoutStyles.container,
            padding: spacing[8],
            textAlign: 'center',
            color: colors.mutedForeground
        }}>
            <h2 style={{ fontSize: fontSize.xl[0] }}>Starship not found</h2>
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
                to="/starships" 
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
                ← Back to Starships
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
                    }}>{starship.name}</h1>
                    <div style={{
                        padding: `${spacing[2]} ${spacing[4]}`,
                        backgroundColor: colors.primary,
                        color: colors.primaryForeground,
                        borderRadius: borderRadius.full,
                        fontSize: fontSize.sm[0],
                        fontWeight: '500'
                    }}>
                        Starship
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
                        }}>Technical Specifications</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Model', value: starship.model },
                                { label: 'Manufacturer', value: starship.manufacturer },
                                { label: 'Class', value: starship.starship_class },
                                { label: 'Length', value: `${starship.length} meters` },
                                { label: 'Max Speed', value: `${starship.max_atmosphering_speed} km/h` },
                                { label: 'Hyperdrive Rating', value: starship.hyperdrive_rating }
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
                        }}>Capacity & Performance</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Crew', value: starship.crew },
                                { label: 'Passengers', value: starship.passengers },
                                { label: 'Cargo Capacity', value: `${starship.cargo_capacity} kg` },
                                { label: 'Consumables', value: starship.consumables },
                                { label: 'Cost', value: `${starship.cost_in_credits} credits` },
                                { label: 'MGLT', value: starship.MGLT }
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
                    {pilots.length > 0 && (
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
                            }}>Known Pilots</h3>
                            <div style={{ 
                                display: 'grid',
                                gap: spacing[3]
                            }}>
                                {pilots.map((pilot, index) => (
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
                                        }}>{pilot}</span>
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

export default StarshipDetail;