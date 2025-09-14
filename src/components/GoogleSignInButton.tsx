// components/GoogleSignInButton.tsx
import React from 'react';
import { useAuth } from '../context/AuthContext';



export const GoogleSignInButton: React.FC = () => {
  const { isLoading, error } = useAuth();

  const handleGoogleSignIn = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/auth/google`;
  };

  return (
    <div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button
        onClick={handleGoogleSignIn}
        disabled={isLoading}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4285F4',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        {isLoading ? 'Loading...' : 'Sign in with Google'}
      </button>
    </div>
  );
};

