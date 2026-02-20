import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface Category {
  id: string;
  name: string;
  budget: number;
}

export default function Budget() {
  const { user } = useAuth();
  const [income, setIncome] = useState<string>(() => {
    const b = JSON.parse(localStorage.getItem(`fp_budget_${user?.id}`) || '{"income":2000}');
    return String(b.income || 2000);
  });
  const [categories, setCategories] = useState<Category[]>(() =>
    JSON.parse(localStorage.getItem(`fp_categories_${user?.id}`) || '[]')
  );
  const [saved, setSaved] = useState(false);

  const updateCatBudget = (id: string, value: string) => {
    setCategories(prev =>
      prev.map(c => c.id === id ? { ...c, budget: parseFloat(value) || 0 } : c)
    );
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(`fp_budget_${user?.id}`, JSON.stringify({ income: parseFloat(income) || 0 }));
    localStorage.setItem(`fp_categories_${user?.id}`, JSON.stringify(categories));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const totalCatBudget = categories.reduce((s, c) => s + c.budget, 0);

  return (
    <div>
      <h2 className="wf-section-title">Presupuesto Mensual</h2>

      <div className="wf-card-gray" style={{ marginBottom: '16px' }}>
        <div className="wf-form-group">
          <label className="wf-label">Ingreso Estimado (€)</label>
          <input
            className="wf-input"
            type="number"
            min="0"
            value={income}
            onChange={e => { setIncome(e.target.value); setSaved(false); }}
            placeholder="2000"
          />
        </div>
      </div>

      <div className="wf-section-title">Límites por Categoría</div>

      {categories.length === 0 ? (
        <div className="wf-empty">Sin categorías. Agrega desde la pantalla de Categorías.</div>
      ) : (
        categories.map(c => {
          const pct = parseFloat(income) > 0 ? (c.budget / parseFloat(income)) * 100 : 0;
          return (
            <div key={c.id} className="wf-card" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px' }}>{c.name}</span>
                <span style={{ fontSize: '11px', color: '#555' }}>{pct.toFixed(0)}% del ingreso</span>
              </div>
              <input
                className="wf-input"
                type="number"
                min="0"
                value={c.budget}
                onChange={e => updateCatBudget(c.id, e.target.value)}
              />
              <div className="wf-progress-bar" style={{ marginTop: '8px' }}>
                <div className="wf-progress-fill" style={{ width: `${Math.min(pct, 100)}%` }} />
              </div>
            </div>
          );
        })
      )}

      <hr className="wf-divider" />

      <div className="wf-card-gray" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
          <span>Total asignado:</span>
          <strong>€{totalCatBudget}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '4px' }}>
          <span>Disponible:</span>
          <strong>€{Math.max(0, (parseFloat(income) || 0) - totalCatBudget).toFixed(0)}</strong>
        </div>
      </div>

      <button className="wf-btn" onClick={handleSave}>
        Guardar Cambios
      </button>

      {saved && (
        <div style={{ border: '2px solid #000', padding: '8px 12px', marginTop: '10px', textAlign: 'center', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', background: '#f0f0f0' }}>
          ✓ Cambios guardados correctamente
        </div>
      )}
    </div>
  );
}