import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
}

export default function Movements() {
  const { user } = useAuth();
  const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');
  const sorted = [...movements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalIn = movements.filter(m => m.type === 'income').reduce((s, m) => s + m.amount, 0);
  const totalOut = movements.filter(m => m.type === 'expense').reduce((s, m) => s + m.amount, 0);

  return (
    <div>
      <h2 className="wf-section-title">Movimientos</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
        <div className="wf-stat-box">
          <div className="value">€{totalIn.toFixed(0)}</div>
          <div className="label">Ingresos</div>
        </div>
        <div className="wf-stat-box">
          <div className="value">€{totalOut.toFixed(0)}</div>
          <div className="label">Gastos</div>
        </div>
      </div>

      <Link to="/log-movement" className="wf-btn" style={{ marginBottom: '16px', display: 'block' }}>
        + Registrar Movimiento
      </Link>

      {sorted.length === 0 ? (
        <div className="wf-empty">Sin movimientos registrados aún.</div>
      ) : (
        sorted.map(m => (
          <div key={m.id} className="wf-movement-row">
            <div>
              <span className={`wf-tag ${m.type === 'income' ? 'wf-tag-income' : 'wf-tag-expense'}`}>
                {m.type === 'income' ? 'Ingreso' : 'Gasto'}
              </span>
              <div style={{ fontSize: '12px', color: '#555', marginTop: '4px' }}>
                {m.category} · {m.date}
              </div>
              {m.description && (
                <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{m.description}</div>
              )}
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '16px', minWidth: '70px', textAlign: 'right' }}>
              {m.type === 'income' ? '+' : '-'}€{m.amount}
            </span>
          </div>
        ))
      )}
    </div>
  );
}