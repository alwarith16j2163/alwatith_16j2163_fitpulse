
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../features/UserSlice';

// Renders the top navigation bar for Guest, Member, or Admin
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = useSelector((state) => state.user.user);
  const cartCount = useSelector((state) =>
    state.store.cart.reduce((sum, item) => sum + item.qty, 0)
  );

  const isLoggedIn = Boolean(user?.email);
  const [searchQuery, setSearchQuery] = useState('');
  const showSearch = pathname === '/store' || pathname === '/admin/bills';

  // Purple to blue gradient
  const barStyle = {
    background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
    borderBottom: '1px solid rgba(255,255,255,0.2)',
    padding: '10px 16px'
  };

  const innerStyle = {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px'
  };

  const navStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '8px'
  };

  // Navigation link styling
  const linkStyle = ({ isActive }) => ({
    padding: '6px 10px',
    border: '1px solid rgba(255,255,255,0.4)',
    background: isActive
      ? 'rgba(255,255,255,0.3)'
      : 'rgba(255,255,255,0.1)',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '13px',
    borderRadius: '5px',
    fontWeight: isActive ? 'bold' : 'normal'
  });

  // Button styling
  const btnStyle = {
    border: '1px solid rgba(255,255,255,0.5)',
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    padding: '6px 10px',
    cursor: 'pointer',
    fontSize: '13px',
    borderRadius: '5px',
    textDecoration: 'none'
  };

  const inputStyle = {
    border: '1px solid rgba(255,255,255,0.5)',
    borderRadius: '4px',
    padding: '6px 8px',
    fontSize: '13px',
    background: '#fff',
    color: '#222'
  };

  const logoStyle = {
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#fff',
    textDecoration: 'none'
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname);
  };

  // Admin navbar
  if (isLoggedIn && user.role === 'admin') {
    return (
      <header style={barStyle}>
        <div style={innerStyle}>
          <Link to="/admin/bills" style={logoStyle}>
            FitPulse Admin
          </Link>

          <nav style={navStyle}>
            <NavLink to="/admin/bills" style={linkStyle}>Invoices</NavLink>
            <NavLink to="/admin/users" style={linkStyle}>Users</NavLink>
            <NavLink to="/admin/tshirts" style={linkStyle}>Inventory</NavLink>
            <NavLink to="/admin/records" style={linkStyle}>Records</NavLink>
            <NavLink to="/admin/workouts/add" style={linkStyle}>Add Workout</NavLink>
            <NavLink to="/admin/workouts/update" style={linkStyle}>Edit Workout</NavLink>
            <NavLink to="/admin/workouts/delete" style={linkStyle}>Delete Workout</NavLink>
          </nav>

          <div style={navStyle}>
            {showSearch && (
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: '4px' }}>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search bills..."
                  aria-label="Search bills"
                  style={inputStyle}
                />
                <button id="search-header" type="submit" style={btnStyle}>
                  Search
                </button>
              </form>
            )}

            <Link to="/admin/profile" style={btnStyle}>
              {user.username}
            </Link>

            <button id="logout-header" onClick={handleLogout} style={btnStyle}>
              Logout
            </button>
          </div>
        </div>
      </header>
    );
  }

  // Member navbar
  if (isLoggedIn) {
    return (
      <header style={barStyle}>
        <div style={innerStyle}>
          <Link to="/calculators" style={logoStyle}>
            FitPulse
          </Link>

          <nav style={navStyle}>
            <NavLink to="/calculators" style={linkStyle}>Calculators</NavLink>
            <NavLink to="/store" style={linkStyle}>Store</NavLink>
            <NavLink to="/bills" style={linkStyle}>Bills</NavLink>
            <NavLink to="/map" style={linkStyle}>Map</NavLink>
            <NavLink to="/workouts" style={linkStyle}>Select Workout</NavLink>
            <NavLink to="/profile" style={linkStyle}>Profile</NavLink>
            <NavLink to="/about" style={linkStyle}>About</NavLink>
          </nav>

          <div style={navStyle}>
            {showSearch && (
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: '4px' }}>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search store..."
                  aria-label="Search"
                  style={inputStyle}
                />
                <button id="search-header" type="submit" style={btnStyle}>
                  Search
                </button>
              </form>
            )}

            <Link to="/cart" style={btnStyle}>
              Cart ({cartCount})
            </Link>

            <Link to="/profile" style={btnStyle}>
              {user.username}
            </Link>

            <button id="logout-header" onClick={handleLogout} style={btnStyle}>
              Logout
            </button>
          </div>
        </div>
      </header>
    );
  }

  // Guest navbar
  return (
    <header style={barStyle}>
      <div style={innerStyle}>
        <Link to="/" style={logoStyle}>
          FitPulse
        </Link>

        <div style={navStyle}>
          <Link to="/about" style={btnStyle}>About</Link>
          <Link to="/login" style={btnStyle}>Sign In</Link>
          <Link to="/register" style={btnStyle}>Register</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
