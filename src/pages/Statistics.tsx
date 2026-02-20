import { useAuth } from '../hooks/useAuth';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Movement {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
}

const GRAYS = ['#000', '#444', '#777', '#aaa', '#ccc', '#e5e5e5'];

export default function Statistics() {
  const { user } = useAuth();
  const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');

  const expenses = movements.filter(m => m.type === 'expense');
  const incomes = movements.filter(m => m.type === 'income');

  // Expenses by category
  const byCat: Record<string, number> = {};
  expenses.forEach(m => {
    byCat[m.category] = (byCat[m.category] || 0) + m.amount;
  });
  const pieData = Object.entries(byCat).map(([name, value]) => ({ name, value }));

  // Monthly bar data
  const byMonth: Record<string, { income: number; expense: number }> = {};
  movements.forEach(m => {
    const month = m.date.substring(0, 7);
    if (!byMonth[month]) byMonth[month] = { income: 0, expense: 0 };
    byMonth[month][m.type] += m.amount;
  });
  const barData = Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({ month: month.substring(5), ...data }));

  if (movements.length === 0) {
    return (
      <div>
        <h2 className="wf-section-title">Estadísticas</h2>
        <div className="wf-empty">Sin datos suficientes para mostrar estadísticas. Registra movimientos primero.</div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="wf-section-title">Estadísticas</h2>

      {/* Pie chart */}
      {pieData.length > 0 && (
        <div className="wf-card">
          <div className="wf-section-title">Gastos por Categoría</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={true}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={GRAYS[i % GRAYS.length]} stroke="#000" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => `€${v.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            {pieData.map((entry, i) => (
              <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
                <div style={{ width: '12px', height: '12px', background: GRAYS[i % GRAYS.length], border: '1px solid #000' }} />
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bar chart */}
      {barData.length > 0 && (
        <div className="wf-card">
          <div className="wf-section-title">Ingresos vs Gastos por Mes</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: 'Courier New' }} />
              <YAxis tick={{ fontSize: 11, fontFamily: 'Courier New' }} />
              <Tooltip formatter={(v: number) => `€${v.toFixed(2)}`} />
              <Bar dataKey="income" name="Ingresos" fill="#aaa" stroke="#000" strokeWidth={1} />
              <Bar dataKey="expense" name="Gastos" fill="#000" stroke="#000" strokeWidth={1} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '12px', height: '12px', background: '#aaa', border: '1px solid #000' }} />
              Ingresos
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '12px', height: '12px', background: '#000' }} />
              Gastos
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="wf-card-gray">
        <div className="wf-section-title">Resumen</div>
        <div style={{ fontSize: '13px', lineHeight: '2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Total Ingresos:</span>
            <strong>€{incomes.reduce((s, m) => s + m.amount, 0).toFixed(2)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Total Gastos:</span>
            <strong>€{expenses.reduce((s, m) => s + m.amount, 0).toFixed(2)}</strong>
          </div>
          <hr style={{ border: 'none', borderTop: '1px solid #000', margin: '4px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Balance:</span>
            <strong>€{(incomes.reduce((s, m) => s + m.amount, 0) - expenses.reduce((s, m) => s + m.amount, 0)).toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}