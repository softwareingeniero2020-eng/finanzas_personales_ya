import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    const ok = login(email, password);
    if (ok) {
      navigate('/');
    } else {
      setError('Email o contraseña incorrectos.');
    }
  };

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px', maxWidth: '400px', margin: '0 auto' }}>
      <div style={{ border: '3px solid #000', padding: '32px 24px' }}>
        <h1 className="wf-title">Finanzas Personales YA</h1>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '48px' }}>💰</span>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '8px', color: '#555' }}>
            Control financiero personal
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="wf-form-group">
            <label className="wf-label">Email</label>
            <input
              className="wf-input"
              type="email"
              placeholder="tucorreo@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="wf-form-group">
            <label className="wf-label">Contraseña</label>
            <input
              className="wf-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div style={{ border: '2px solid #000', background: '#000', color: '#fff', padding: '8px 12px', marginBottom: '14px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              ⚠ {error}
            </div>
          )}

          <button className="wf-btn" type="submit">
            Iniciar Sesión
          </button>
        </form>

        <hr className="wf-divider" />

        <p style={{ textAlign: 'center', fontSize: '13px' }}>
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="wf-link">Registrarse</Link>
        </p>
      </div>
    </div>
  );
}