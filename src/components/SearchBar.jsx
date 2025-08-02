
import { useState } from 'react';
import { colors, spacing, borderRadius, fontSize, inputStyles, buttonStyles } from '../styles/shadcn';

function SearchBar({ onSearch, placeholder = "Search...", disabled = false }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div style={{ 
      marginBottom: spacing[8],
      display: 'flex',
      justifyContent: 'center'
    }}>
      <form onSubmit={handleSubmit} style={{ 
        display: 'flex',
        alignItems: 'center',
        maxWidth: '500px',
        width: '100%',
        position: 'relative',
        gap: spacing[2]
      }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          style={{
            ...inputStyles.base,
            flex: 1,
            paddingRight: searchTerm ? '120px' : '90px',
            borderRadius: borderRadius.full,
            opacity: disabled ? 0.5 : 1
          }}
          onFocus={(e) => {
            if (!disabled) {
              e.currentTarget.style.outline = `2px solid ${colors.ring}`;
              e.currentTarget.style.outlineOffset = '2px';
            }
          }}
          onBlur={(e) => {
            e.currentTarget.style.outline = 'none';
          }}
        />
        
        <div style={{
          position: 'absolute',
          right: spacing[2],
          display: 'flex',
          gap: spacing[1],
          alignItems: 'center'
        }}>
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              style={{
                ...buttonStyles.base,
                ...buttonStyles.variants.secondary,
                ...buttonStyles.sizes.sm,
                borderRadius: borderRadius.full,
                opacity: disabled ? 0.5 : 1
              }}
              onMouseEnter={(e) => {
                if (!disabled) {
                  e.currentTarget.style.backgroundColor = colors.accent;
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!disabled) {
                  e.currentTarget.style.backgroundColor = colors.secondary;
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              Clean
            </button>
          )}
          
          <button
            type="submit"
            disabled={disabled}
            style={{
              ...buttonStyles.base,
              ...buttonStyles.variants.default,
              ...buttonStyles.sizes.sm,
              borderRadius: borderRadius.full,
              opacity: disabled ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!disabled) {
                e.currentTarget.style.backgroundColor = 'hsl(222.2 47.4% 11.2% / 0.9)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!disabled) {
                e.currentTarget.style.backgroundColor = colors.primary;
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchBar;