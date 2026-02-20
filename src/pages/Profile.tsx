import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');

  const totalIncome = movements.filter(m => m.type === 'income').reduce((s, m) => s + m.amount, 0);
  const totalExpense = movements.filter(m => m.type === 'expense').reduce((s, m) => s + m.amount, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleClearData = () => {
    if (window.confirm('¿Estás seguro? Se borrarán todos tus movimientos.')) {
      localStorage.setItem(`fp_movements_${user?.id}`, JSON.stringify([]));
      window.location.reload();
    }
  };

  return (
    <div>
      <h2 className="wf-section-title">Perfil</h2>

      {/* User info */}
      <div className="wf-card" style={{ textAlign: 'center', marginBottom: '16px' }}>
        <div style={{ width: '60px', height: '60px', border: '3px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: '28px' }}>
          👤
        </div>
        <div style={{ fontWeight: 'bold', fontSize: '18px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {user?.name}
        </div>
        <div style={{ fontSize: '13px', color: '#555', marginTop: '4px' }}>
          {user?.email}
        </div>
        <div style={{ fontSize: '11px', color: '#aaa', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          ID: {user?.id}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '16px' }}>
        <div className="wf-stat-box">
          <div className="value" style={{ fontSize: '16px' }}>{movements.length}</div>
          <div className="label">Movimientos</div>
        </div>
        <div className="wf-stat-box">
          <div className="value" style={{ fontSize: '16px' }}>€{totalIncome.toFixed(0)}</div>
          <div className="label">Ingresos</div>
        </div>
        <div className="wf-stat-box">
          <div className="value" style={{ fontSize: '16px' }}>€{totalExpense.toFixed(0)}</div>
          <div className="label">Gastos</div>
        </div>
      </div>

      <hr className="wf-divider" />

      <div className="wf-section-title">Opciones</div>

      <button className="wf-btn-outline" style={{ marginBottom: '8px' }} onClick={handleClearData}>
        🗑 Borrar todos los movimientos
      </button>

      <button className="wf-btn" onClick={handleLogout}>
        Cerrar Sesión
      </button>

      <hr className="wf-divider" />

      <div style={{ textAlign: 'center', fontSize: '11px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Finanzas Personales YA — v1.0
      </div>
    </div>
  );
}