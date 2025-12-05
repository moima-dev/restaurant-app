import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [role, setRole] = useState('EMPLOYEE');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === 'EMPLOYEE') navigate('/employee');
    if (role === 'RESTAURANT') navigate('/restaurant');
    if (role === 'HR') navigate('/hr');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: 24,
          borderRadius: 12,
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          width: 360,
          textAlign: 'center',
        }}
      >
        <h1>Staff Catering Portal</h1>
        <p style={{ color: '#6b7280' }}>
          Choose your role to access the application.
        </p>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ width: '100%', marginTop: 16, marginBottom: 16 }}
        >
          <option value="EMPLOYEE">Employee</option>
          <option value="RESTAURANT">Restaurant</option>
          <option value="HR">HR</option>
        </select>
        <button onClick={handleLogin} style={{ width: '100%' }}>
          Continue
        </button>
      </div>
    </div>
  );
}
