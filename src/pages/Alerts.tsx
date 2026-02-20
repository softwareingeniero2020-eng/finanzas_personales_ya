import { useAuth } from '../hooks/useAuth';

interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
}

interface Category {
  id: string;
  name: string;
  budget: number;
}

export default function Alerts() {
  const { user } = useAuth();
  const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');
  const categories: Category[] = JSON.parse(localStorage.getItem(`fp_categories_${user?.id}`) || '[]');

  const expenses = movements.filter(m => m.type === 'expense');

  const alerts: Array<{ level: 'danger' | 'warning' | 'ok'; icon: string; title: string; message: string }> = [];

  categories.forEach(cat => {
    const catExpenses = expenses.filter(m => m.category === cat.name).reduce((s, m) => s + m.amount, 0);
    const pct = cat.budget > 0 ? (catExpenses / cat.budget) * 100 : 0;

    if (pct >= 100) {
      alerts.push({
        level: 'danger',
        icon: '🚨',
        title: `¡Límite superado: ${cat.name}!`,
        message: `Has gastado €${catExpenses.toFixed(0)} de un presupuesto de €${cat.budget}. Has superado el 100% del límite.`,
      });
    } else if (pct >= 80) {
      alerts.push({
        level: 'warning',
        icon: '⚠️',
        title: `Cerca del límite: ${cat.name}`,
        message: `Has gastado €${catExpenses.toFixed(0)} de €${cat.budget} (${pct.toFixed(0)}%). Queda poca disponibilidad.`,
      });
    } else {
      alerts.push({
        level: 'ok',
        icon: '✅',
        title: `Todo bajo control: ${cat.name}`,
        message: `Has gastado €${catExpenses.toFixed(0)} de €${cat.budget} (${pct.toFixed(0)}%). Dentro del presupuesto.`,
      });
    }
  });

  const dangerCount = alerts.filter(a => a.level === 'danger').length;
  const warningCount = alerts.filter(a => a.level === 'warning').length;

  return (
    <div>
      <h2 className="wf-section-title">Alertas</h2>

      {/* Summary panel */}
      <div className="wf-card-gray" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{dangerCount}</div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Críticas</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{warningCount}</div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Advertencias</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{alerts.length - dangerCount - warningCount}</div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>OK</div>
          </div>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="wf-empty">Sin categorías configuradas. Ve a Categorías para agregar.</div>
      ) : alerts.length === 0 ? (
        <div className="wf-empty">Sin alertas.</div>
      ) : (
        // Show danger first, then warnings, then ok
        [...alerts]
          .sort((a, b) => {
            const order = { danger: 0, warning: 1, ok: 2 };
            return order[a.level] - order[b.level];
          })
          .map((alert, i) => (
            <div key={i} className={`wf-alert-card ${alert.level}`}>
              <div className="icon">{alert.icon}</div>
              <div className="text">
                <strong>{alert.title}</strong>
                <br />
                {alert.message}
              </div>
            </div>
          ))
      )}
    </div>
  );
}