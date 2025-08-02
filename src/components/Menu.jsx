import { NavLink } from "react-router-dom";
import { colors, spacing, borderRadius, fontSize, boxShadow, layoutStyles } from '../styles/shadcn';

function Menu() {
  const navItems = [
    { path: '/', label: '🏠 Home' },
    { path: '/people', label: '👥 People' },
    { path: '/planets', label: '🪐 Planets' },
    { path: '/films', label: '🎬 Films' },
    { path: '/species', label: '🧬 Species' },
    { path: '/vehicles', label: '🚗 Vehicles' },
    { path: '/starships', label: '🚀 Starships' },
  ];

  const navLinkStyle = {
    color: colors.primaryForeground,
    textDecoration: 'none',
    padding: `${spacing[2]} ${spacing[4]}`,
    borderRadius: borderRadius.md,
    fontWeight: '500',
    fontSize: fontSize.sm[0],
    transition: 'all 0.2s ease-in-out',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '2.25rem'
  };

  const activeNavLinkStyle = {
    ...navLinkStyle,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    boxShadow: boxShadow.sm
  };

  const handleMouseEnter = (e) => {
    if (!e.currentTarget.classList.contains('active')) {
      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
      e.currentTarget.style.transform = 'translateY(-1px)';
    }
  };

  const handleMouseLeave = (e) => {
    if (!e.currentTarget.classList.contains('active')) {
      e.currentTarget.style.backgroundColor = 'transparent';
      e.currentTarget.style.transform = 'translateY(0)';
    }
  };

  return (
    <header style={{
      background: 'linear-gradient(135deg, hsl(222.2 47.4% 11.2%) 0%, hsl(222.2 47.4% 11.2% / 0.9) 100%)',
      padding: 0,
      boxShadow: boxShadow.md,
      position: 'sticky',
      top: 0,
      zIndex: 50,
      borderBottom: `1px solid ${colors.border}`,
      backdropFilter: 'blur(10px)'
    }}>
      <nav style={{
        ...layoutStyles.container,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        minHeight: '4rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: spacing[3]
        }}>
          <h1 style={{
            color: colors.primaryForeground,
            margin: 0,
            fontSize: fontSize['2xl'][0],
            fontWeight: '700',
            lineHeight: fontSize['2xl'][1].lineHeight,
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            letterSpacing: '-0.025em'
          }}>
              Star Wars Universe
          </h1>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: spacing[1],
          flexWrap: 'wrap'
        }}>
          {navItems.map(({ path, label }) => (
            <NavLink 
              key={path}
              to={path} 
              style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Menu;