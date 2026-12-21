
import { Link } from 'react-router-dom';

// Public landing page
const Home = () => {
  const boxStyle = {
    background: 'rgba(255, 255, 255, 0.92)',
    border: '1px solid rgba(255,255,255,0.4)',
    padding: '20px',
    marginBottom: '16px',
    borderRadius: '14px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
  };

  const btnStyle = {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    padding: '11px 20px',
    textDecoration: 'none',
    borderRadius: '8px',
    display: 'inline-block',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
    transition: 'all 0.3s ease',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '30px 16px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #6dd5ed 100%)',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '16px auto' }}>

        {/* Hero Section */}
        <div
          style={{
            ...boxStyle,
            textAlign: 'center',
            padding: '40px 24px',
          }}
        >
          <h1
            style={{
              fontSize: '30px',
              fontWeight: 'bold',
              marginBottom: '12px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            FitPulse Health & Fitness Platform
          </h1>

          <p style={{ color: '#555', marginBottom: '24px', lineHeight: '1.6' }}>
            Personal health and weight tracking and training apparel.
            Sign in to access the services.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/login" style={btnStyle}>
              Sign In to Access Services
            </Link>

            <Link to="/register" style={btnStyle}>
              Register New Account
            </Link>

            <Link
              to="/about"
              style={{
                ...btnStyle,
                background: 'linear-gradient(135deg, #11998e, #38ef7d)',
              }}
            >
              About Project
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          <div style={boxStyle}>
            <h3
              style={{
                fontWeight: 'bold',
                marginBottom: '10px',
                color: '#667eea',
              }}
            >
              Personal Health & Weight Management
            </h3>

            <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.7' }}>
              Calculate BMI, daily calorie targets, and activity steps.
              Every record is privately stored under your account.
            </p>
          </div>

          <div style={boxStyle}>
            <h3
              style={{
                fontWeight: 'bold',
                marginBottom: '10px',
                color: '#764ba2',
              }}
            >
              Training T-Shirt Store & Cart
            </h3>

            <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.7' }}>
              Explore workout apparel, manage your cart, and complete
              orders with invoice tracking.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p
          style={{
            textAlign: 'center',
            color: '#fff',
            fontSize: '13px',
            marginTop: '25px',
          }}
        >
          © 2026 FitPulse Health & Fitness Platform
        </p>

      </div>
    </div>
  );
};

export default Home;
