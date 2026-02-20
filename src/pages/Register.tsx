import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password || !confirm) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (password !== confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    const ok = register(name, email, password);
    if (ok) {
      navigate('/');
    } else {
      setError('Ya existe una cuenta con ese email.');
    }
  };

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px', maxWidth: '400px', margin: '0 auto' }}>
      <div style={{ border: '3px solid #000', padding: '32px 24px' }}>
        <h1 className="wf-title">Crear Cuenta</h1>

        <form onSubmit={handleSubmit}>
          <div className="wf-form-group">
            <label className="wf-label">Nombre Completo</label>
            <input
              className="wf-input"
              type="text"
              placeholder="Juan Pérez"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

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
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <div className="wf-form-group">
            <label className="wf-label">Confirmar Contraseña</label>
            <input
              className="wf-input"
              type="password"
              placeholder="Repite tu contraseña"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
          </div>

          {error && (
            <div style={{ border: '2px solid #000', background: '#000', color: '#fff', padding: '8px 12px', marginBottom: '14px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              ⚠ {error}
            </div>
          )}

          <button className="wf-btn" type="submit">
            Crear Cuenta
          </button>
        </form>

        <hr className="wf-divider" />

        <p style={{ textAlign: 'center', fontSize: '13px' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="wf-link">Iniciar Sesión</Link>
        </p>
      </div>
    </div>
  );
}