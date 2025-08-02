import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import { colors, spacing, fontSize, borderRadius, cardStyles, buttonStyles, layoutStyles } from '../../styles/shadcn';

function PersonDetail() {
    const { id } = useParams();
    const [person, setPerson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [films, setFilms] = useState([]);
    const [homeworld, setHomeworld] = useState(null);

    useEffect(() => {
        const fetchPerson = async () => {
            try {
                setLoading(true);
                const result = await api.getPersonDetail(id);
                setPerson(result);
                
            
                if (result.homeworld) {
                    const homeworldId = result.homeworld.split('/').filter(Boolean).pop();
                    const homeworldData = await api.getPlanetDetail(homeworldId);
                    setHomeworld(homeworldData.name || 'Unknown');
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

        fetchPerson();
    }, [id]);

    if (loading) return <Loading message="Loading character details..." />;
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
    if (!person) return (
        <div style={{ 
            ...layoutStyles.container,
            padding: spacing[8],
            textAlign: 'center',
            color: colors.mutedForeground
        }}>
            <h2 style={{ fontSize: fontSize.xl[0] }}>Character not found</h2>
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
                to="/people" 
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
                ← Back to Characters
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
                    }}>{person.name}</h1>
                    <div style={{
                        padding: `${spacing[2]} ${spacing[4]}`,
                        backgroundColor: colors.primary,
                        color: colors.primaryForeground,
                        borderRadius: borderRadius.full,
                        fontSize: fontSize.sm[0],
                        fontWeight: '500'
                    }}>
                        Character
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
                                { label: 'Height', value: `${person.height} cm` },
                                { label: 'Mass', value: `${person.mass} kg` },
                                { label: 'Hair Color', value: person.hair_color },
                                { label: 'Skin Color', value: person.skin_color },
                                { label: 'Eye Color', value: person.eye_color }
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
                        }}>Personal Information</h3>
                        <div style={{ display: 'grid', gap: spacing[3] }}>
                            {[
                                { label: 'Birth Year', value: person.birth_year },
                                { label: 'Gender', value: person.gender },
                                ...(homeworld ? [{ label: 'Homeworld', value: homeworld }] : [])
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
                                    padding: spacing[4],
                                    backgroundColor: colors.background,
                                    borderRadius: borderRadius.md,
                                    border: `1px solid ${colors.border}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: spacing[3]
                                }}>
                                    <div style={{
                                        width: '8px',
                                        height: '8px',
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
    );
}

export default PersonDetail;