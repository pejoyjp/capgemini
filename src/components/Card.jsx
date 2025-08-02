
import { Link } from 'react-router-dom';
import { colors, spacing, borderRadius, fontSize, cardStyles } from '../styles/shadcn';

function Card({ item, type, fields, linkPath }) {

  const validFields = fields.filter(field => {
    const value = item[field.key];
    return value && value !== 'unknown' && value !== 'n/a' && value !== 'none';
  });

  return (
    <div style={{
      ...cardStyles.base,
      minHeight: '200px',
      display: 'flex',
      flexDirection: 'column',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      Object.assign(e.currentTarget.style, cardStyles.hover);
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = cardStyles.base.boxShadow;
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: spacing[4]
      }}>
        <h3 style={{ 
          color: colors.cardForeground,
          margin: 0,
          fontSize: fontSize.lg[0],
          fontWeight: '600',
          lineHeight: fontSize.lg[1].lineHeight,
          flex: 1
        }}>
          {item.title || item.name}
        </h3>
        <div style={{
          padding: `${spacing[1]} ${spacing[2]}`,
          backgroundColor: colors.muted,
          color: colors.mutedForeground,
          fontSize: fontSize.xs[0],
          borderRadius: borderRadius.sm,
          fontWeight: '500',
          textTransform: 'capitalize',
          marginLeft: spacing[2]
        }}>
          {type}
        </div>
      </div>
      
      <div style={{ marginBottom: spacing[5], flex: 1 }}>
        {validFields.length > 0 ? (
          <div style={{ 
            display: 'grid',
            gap: spacing[2],
            marginBottom: spacing[1]
          }}>
            {validFields.slice(0, 3).map((field) => {
              const value = item[field.key];
              return (
                <div key={field.key} style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: spacing[1],
                  borderBottom: `1px solid ${colors.border}`
                }}>
                  <span style={{ 
                    color: colors.mutedForeground,
                    fontSize: fontSize.sm[0],
                    fontWeight: '500'
                  }}>{field.label}</span>
                  <span style={{ 
                    color: colors.foreground,
                    fontSize: fontSize.sm[0],
                    textAlign: 'right',
                    maxWidth: '60%',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>{value}</span>
                </div>
              );
            })}
            {validFields.length > 3 && (
              <div style={{
                color: colors.mutedForeground,
                fontSize: fontSize.xs[0],
                textAlign: 'center',
                fontStyle: 'italic',
                marginTop: spacing[1]
              }}>
                +{validFields.length - 3} more details
              </div>
            )}
          </div>
        ) : (
          <div style={{
            padding: spacing[6],
            textAlign: 'center',
            color: colors.mutedForeground,
            backgroundColor: colors.muted,
            borderRadius: borderRadius.md,
            border: `1px dashed ${colors.border}`,
            margin: `${spacing[2]} 0`
          }}>
            <div style={{ margin: 0, fontSize: fontSize.sm[0], marginBottom: spacing[1] }}>
              📋 Limited information
            </div>
            <div style={{ margin: 0, fontSize: fontSize.xs[0], opacity: 0.8 }}>
              Click to view full details
            </div>
          </div>
        )}
      </div>
      
      <Link 
        to={linkPath}
        style={{ 
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '2.5rem',
          padding: `0 ${spacing[4]}`,
          backgroundColor: colors.primary,
          color: colors.primaryForeground,
          textDecoration: 'none',
          borderRadius: borderRadius.md,
          fontWeight: '500',
          fontSize: fontSize.sm[0],
          transition: 'all 0.2s ease-in-out',
          marginTop: 'auto',
          border: 'none',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'hsl(222.2 47.4% 11.2% / 0.9)';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.primary;
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        View Details
      </Link>
    </div>
  );
}

export default Card;