import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

interface Category {
  id: string;
  name: string;
  budget: number;
}

interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
}

export default function Dashboard() {
  const { user } = useAuth();

  const categories: Category[] = JSON.parse(localStorage.getItem(`fp_categories_${user?.id}`) || '[]');
  const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');
  const budget = JSON.parse(localStorage.getItem(`fp_budget_${user?.id}`) || '{"income":2000}');

  const totalBudget = categories.reduce((sum, c) => sum + c.budget, 0);
  const totalExpenses = movements
    .filter(m => m.type === 'expense')
    .reduce((sum, m) => sum + m.amount, 0);
  const totalIncome = movements
    .filter(m => m.type === 'income')
    .reduce((sum, m) => sum + m.amount, 0);
  const balance = (budget.income || 0) + totalIncome - totalExpenses;
  const progressPct = totalBudget > 0 ? Math.min((totalExpenses / totalBudget) * 100, 100) : 0;

  const fillClass = progressPct >= 80 ? 'wf-progress-fill-dark' : progressPct >= 50 ? 'wf-progress-fill' : 'wf-progress-fill-light';

  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#555' }}>Bienvenido/a,</p>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>{user?.name || 'Usuario'}</h2>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
        <div className="wf-stat-box">
          <div className="value">€{balance.toFixed(0)}</div>
          <div className="label">Saldo Disponible</div>
        </div>
        <div className="wf-stat-box">
          <div className="value">€{totalBudget}</div>
          <div className="label">Presupuesto Mes</div>
        </div>
      </div>

      {/* Gasto progress */}
      <div className="wf-card-gray" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Gastado</span>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>€{totalExpenses.toFixed(0)} / €{totalBudget}</span>
        </div>
        <div className="wf-progress-bar">
          <div className={fillClass} style={{ width: `${progressPct}%` }} />
        </div>
        <p style={{ fontSize: '11px', textAlign: 'right', marginTop: '4px', color: '#555' }}>
          {progressPct.toFixed(0)}% del presupuesto
        </p>
      </div>

      {/* Quick actions */}
      <div className="wf-section-title">Acciones Rápidas</div>

      <Link to="/statistics" className="wf-btn" style={{ marginBottom: '8px', display: 'block' }}>
        📊 Ver Gráficos
      </Link>
      <Link to="/log-movement" className="wf-btn" style={{ marginBottom: '8px', display: 'block' }}>
        ➕ Registrar Movimiento
      </Link>
      <Link to="/categories" className="wf-btn" style={{ marginBottom: '8px', display: 'block' }}>
        📂 Categorías
      </Link>
      <Link to="/alerts" className="wf-btn" style={{ marginBottom: '8px', display: 'block' }}>
        🚨 Alertas
      </Link>

      {/* Last movements */}
      {movements.length > 0 && (
        <>
          <hr className="wf-divider" />
          <div className="wf-section-title">Últimos Movimientos</div>
          {movements.slice(-3).reverse().map(m => (
            <div key={m.id} className="wf-movement-row">
              <div>
                <span className={`wf-tag ${m.type === 'income' ? 'wf-tag-income' : 'wf-tag-expense'}`}>
                  {m.type === 'income' ? 'Ingreso' : 'Gasto'}
                </span>
                <span style={{ fontSize: '12px', marginLeft: '8px', color: '#555' }}>{m.category}</span>
              </div>
              <span style={{ fontWeight: 'bold' }}>
                {m.type === 'income' ? '+' : '-'}€{m.amount}
              </span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}