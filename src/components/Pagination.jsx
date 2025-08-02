
import { colors, spacing, borderRadius, fontSize, buttonStyles } from '../styles/shadcn';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push({ type: 'page', value: i, key: `page-${i}` });
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push({ type: 'page', value: i, key: `page-${i}` });
        }
        pages.push({ type: 'ellipsis', value: '...', key: 'ellipsis-1' });
        pages.push({ type: 'page', value: totalPages, key: `page-${totalPages}` });
      } else if (currentPage >= totalPages - 2) {
        pages.push({ type: 'page', value: 1, key: 'page-1' });
        pages.push({ type: 'ellipsis', value: '...', key: 'ellipsis-1' });
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push({ type: 'page', value: i, key: `page-${i}` });
        }
      } else {
        pages.push({ type: 'page', value: 1, key: 'page-1' });
        pages.push({ type: 'ellipsis', value: '...', key: 'ellipsis-1' });
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push({ type: 'page', value: i, key: `page-${i}` });
        }
        pages.push({ type: 'ellipsis', value: '...', key: 'ellipsis-2' });
        pages.push({ type: 'page', value: totalPages, key: `page-${totalPages}` });
      }
    }
    
    return pages;
  };

  const buttonStyle = {
    ...buttonStyles.base,
    ...buttonStyles.variants.outline,
    ...buttonStyles.sizes.sm,
    margin: `0 ${spacing[1]}`,
    minWidth: '2.25rem'
  };

  const activeButtonStyle = {
    ...buttonStyles.base,
    ...buttonStyles.variants.default,
    ...buttonStyles.sizes.sm,
    margin: `0 ${spacing[1]}`,
    minWidth: '2.25rem'
  };

  const disabledButtonStyle = {
    ...buttonStyles.base,
    ...buttonStyles.variants.outline,
    ...buttonStyles.sizes.sm,
    margin: `0 ${spacing[1]}`,
    minWidth: '2.25rem',
    opacity: 0.5,
    cursor: 'not-allowed'
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      margin: `${spacing[8]} 0`,
      flexWrap: 'wrap',
      gap: spacing[1]
    }}>
      <button
        style={{...buttonStyle, ...(currentPage === 1 ? {opacity: 0.5, cursor: 'not-allowed'} : {})}}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        onMouseEnter={(e) => {
          if (currentPage > 1) {
            e.currentTarget.style.backgroundColor = colors.accent;
            e.currentTarget.style.transform = 'translateY(-1px)';
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage > 1) {
            e.currentTarget.style.backgroundColor = colors.background;
            e.currentTarget.style.transform = 'translateY(0)';
          }
        }}
      >
        Previous
      </button>
      
      {getPageNumbers().map((pageItem) => {
        if (pageItem.type === 'ellipsis') {
          return (
            <span key={pageItem.key} style={{ 
              padding: `${spacing[2]} ${spacing[1]}`,
              color: colors.mutedForeground,
              fontSize: fontSize.sm[0]
            }}>
              {pageItem.value}
            </span>
          );
        }
        
        return (
          <button
            key={pageItem.key}
            style={currentPage === pageItem.value ? activeButtonStyle : buttonStyle}
            onClick={() => onPageChange(pageItem.value)}
            onMouseEnter={(e) => {
              if (currentPage !== pageItem.value) {
                e.currentTarget.style.backgroundColor = colors.accent;
                e.currentTarget.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== pageItem.value) {
                e.currentTarget.style.backgroundColor = colors.background;
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            {pageItem.value}
          </button>
        );
      })}
      
      <button
        style={{...buttonStyle, ...(currentPage === totalPages ? {opacity: 0.5, cursor: 'not-allowed'} : {})}}
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        onMouseEnter={(e) => {
          if (currentPage < totalPages) {
            e.currentTarget.style.backgroundColor = colors.accent;
            e.currentTarget.style.transform = 'translateY(-1px)';
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage < totalPages) {
            e.currentTarget.style.backgroundColor = colors.background;
            e.currentTarget.style.transform = 'translateY(0)';
          }
        }}
      >
        Next
      </button>
      
      <div style={{ 
        marginLeft: spacing[5],
        color: colors.mutedForeground,
        fontSize: fontSize.sm[0]
      }}>
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
}

export default Pagination;