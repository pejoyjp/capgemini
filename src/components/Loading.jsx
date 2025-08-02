
import { colors, spacing, fontSize } from '../styles/shadcn';
import { useEffect } from 'react';

function Loading({ message = "Loading..." }) {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: `${spacing[16]} ${spacing[5]}`,
      color: colors.mutedForeground
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: `3px solid ${colors.border}`,
        borderTop: `3px solid ${colors.primary}`,
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: spacing[5]
      }}></div>
      
      <p style={{
        margin: 0,
        fontSize: fontSize.base[0],
        fontWeight: '500',
        color: colors.mutedForeground
      }}>
        {message}
      </p>
    </div>
  );
}

export default Loading;