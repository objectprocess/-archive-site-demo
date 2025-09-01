import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 1rem 1rem 2rem', // Added uniform padding
      backgroundColor: 'transparent',
      width: '100%',
      height: '60px', // Fixed height for consistency
      position: 'relative', // Needed for absolute child positioning
    }}>
      {/* Left-aligned buttons */}
      <nav style={{ 
        display: 'flex', 
        height: '40px',
        gap: '1rem',
        alignItems: 'center', // Vertically center buttons
      }}>
        <Link 
          to="/" 
          style={{
            padding: '0.5rem 1rem',
            background: 'none',
            color: '#333',
            border: '1px solid #333',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Home
        </Link>
        <Link 
          to="/about" 
          style={{
            padding: '0.5rem 1rem',
            background: 'none',
            color: '#333',
            border: '1px solid #333',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          About
        </Link>
        <Link 
          to="/downloads" 
          style={{
            padding: '0.5rem 1rem',
            background: 'none',
            color: '#333',
            border: '1px solid #333',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Downloads
        </Link>
      </nav>

      {/* Centered title */}
      <div style={{
        fontSize: '2.2rem',
        letterSpacing: '-0.05em',
        color: '#333',
        position: 'absolute',
        left: '50%',
        top: '50%', // Center vertically
        transform: 'translate(-50%, -50%)', // Perfect centering
        fontFamily: "'KamoLemo'", // Align with App.css
        
        pointerEvents: 'none', // Allow clicks to pass through
      }}>
        archive.objectprocess
      </div>
    </header>
  );
};

export default Header; 