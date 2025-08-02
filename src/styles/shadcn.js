
export const colors = {
  // Base colors
  background: 'hsl(0 0% 100%)',
  foreground: 'hsl(222.2 84% 4.9%)',
  
  // Muted colors
  muted: 'hsl(210 40% 98%)',
  mutedForeground: 'hsl(215.4 16.3% 46.9%)',
  
  // Popover colors
  popover: 'hsl(0 0% 100%)',
  popoverForeground: 'hsl(222.2 84% 4.9%)',
  
  // Card colors
  card: 'hsl(0 0% 100%)',
  cardForeground: 'hsl(222.2 84% 4.9%)',
  
  // Border and input
  border: 'hsl(214.3 31.8% 91.4%)',
  input: 'hsl(214.3 31.8% 91.4%)',
  
  // Primary colors
  primary: 'hsl(222.2 47.4% 11.2%)',
  primaryForeground: 'hsl(210 40% 98%)',
  
  // Secondary colors
  secondary: 'hsl(210 40% 96%)',
  secondaryForeground: 'hsl(222.2 84% 4.9%)',
  
  // Accent colors
  accent: 'hsl(210 40% 96%)',
  accentForeground: 'hsl(222.2 84% 4.9%)',
  
  // Destructive colors
  destructive: 'hsl(0 84.2% 60.2%)',
  destructiveForeground: 'hsl(210 40% 98%)',
  
  // Ring color
  ring: 'hsl(222.2 84% 4.9%)',
  
  // Resource specific colors
  people: 'hsl(221.2 83.2% 53.3%)',
  planets: 'hsl(142.1 76.2% 36.3%)',
  films: 'hsl(47.9 95.8% 53.1%)',
  species: 'hsl(197.2 95.8% 39.8%)',
  vehicles: 'hsl(24.6 95% 53.1%)',
  starships: 'hsl(262.1 83.3% 57.8%)',
};

export const spacing = {
  0: '0px',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
};

export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  default: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
};

export const fontSize = {
  xs: ['0.75rem', { lineHeight: '1rem' }],
  sm: ['0.875rem', { lineHeight: '1.25rem' }],
  base: ['1rem', { lineHeight: '1.5rem' }],
  lg: ['1.125rem', { lineHeight: '1.75rem' }],
  xl: ['1.25rem', { lineHeight: '1.75rem' }],
  '2xl': ['1.5rem', { lineHeight: '2rem' }],
  '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
  '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
};

export const boxShadow = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  default: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  none: '0 0 #0000',
};

// Component styles following Shadcn/ui patterns
export const cardStyles = {
  base: {
    borderRadius: borderRadius.lg,
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.card,
    color: colors.cardForeground,
    boxShadow: boxShadow.sm,
    padding: spacing[6],
    transition: 'all 0.2s ease-in-out',
  },
  hover: {
    boxShadow: boxShadow.md,
    transform: 'translateY(-1px)',
  }
};

export const buttonStyles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    fontSize: fontSize.sm[0],
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out',
    cursor: 'pointer',
    border: 'none',
    textDecoration: 'none',
    outline: 'none',
    '&:focus': {
      outline: `2px solid ${colors.ring}`,
      outlineOffset: '2px',
    }
  },
  
  sizes: {
    sm: {
      height: '2.25rem',
      padding: `0 ${spacing[3]}`,
      fontSize: fontSize.sm[0],
    },
    default: {
      height: '2.5rem',
      padding: `0 ${spacing[4]}`,
      fontSize: fontSize.sm[0],
    },
    lg: {
      height: '2.75rem',
      padding: `0 ${spacing[8]}`,
      fontSize: fontSize.base[0],
    },
  },
  
  variants: {
    default: {
      backgroundColor: colors.primary,
      color: colors.primaryForeground,
      '&:hover': {
        backgroundColor: 'hsl(222.2 47.4% 11.2% / 0.9)',
      }
    },
    secondary: {
      backgroundColor: colors.secondary,
      color: colors.secondaryForeground,
      '&:hover': {
        backgroundColor: 'hsl(210 40% 96% / 0.8)',
      }
    },
    outline: {
      border: `1px solid ${colors.border}`,
      backgroundColor: colors.background,
      color: colors.foreground,
      '&:hover': {
        backgroundColor: colors.accent,
        color: colors.accentForeground,
      }
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.foreground,
      '&:hover': {
        backgroundColor: colors.accent,
        color: colors.accentForeground,
      }
    },
  }
};

export const inputStyles = {
  base: {
    display: 'flex',
    height: '2.5rem',
    width: '100%',
    borderRadius: borderRadius.md,
    border: `1px solid ${colors.input}`,
    backgroundColor: colors.background,
    padding: `0 ${spacing[3]}`,
    fontSize: fontSize.sm[0],
    color: colors.foreground,
    outline: 'none',
    transition: 'all 0.2s ease-in-out',
    '&:focus': {
      outline: `2px solid ${colors.ring}`,
      outlineOffset: '2px',
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
    '&::placeholder': {
      color: colors.mutedForeground,
    }
  }
};

export const layoutStyles = {
  container: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 ${spacing[4]}`,
  },
  
  grid: {
    display: 'grid',
    gap: spacing[6],
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
  },
  
  flexCenter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  textCenter: {
    textAlign: 'center',
  }
};

// Helper functions
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const getResourceColor = (type) => {
  const resourceColors = {
    people: colors.people,
    planets: colors.planets,
    films: colors.films,
    species: colors.species,
    vehicles: colors.vehicles,
    starships: colors.starships,
  };
  return resourceColors[type] || colors.secondary;
};