import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface Category {
  id: string;
  name: string;
  budget: number;
}

export default function Categories() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>(() =>
    JSON.parse(localStorage.getItem(`fp_categories_${user?.id}`) || '[]')
  );
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBudget, setNewBudget] = useState('');
  const [error, setError] = useState('');

  const save = (cats: Category[]) => {
    setCategories(cats);
    localStorage.setItem(`fp_categories_${user?.id}`, JSON.stringify(cats));
  };

  const handleAdd = () => {
    setError('');
    if (!newName.trim()) { setError('Ingresa un nombre.'); return; }
    if (!newBudget || isNaN(Number(newBudget)) || Number(newBudget) <= 0) {
      setError('Ingresa un presupuesto válido.'); return;
    }
    const cat: Category = { id: Date.now().toString(), name: newName.trim(), budget: parseFloat(newBudget) };
    save([...categories, cat]);
    setNewName(''); setNewBudget(''); setShowForm(false);
  };

  const handleDelete = (id: string) => {
    save(categories.filter(c => c.id !== id));
  };

  return (
    <div>
      <h2 className="wf-section-title">Categorías</h2>

      {categories.length === 0 && (
        <div className="wf-empty">Sin categorías. Agrega una.</div>
      )}

      {categories.map(c => (
        <div key={c.id} className="wf-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.name}</div>
            <div style={{ fontSize: '12px', color: '#555', marginTop: '4px' }}>Presupuesto: <strong>€{c.budget}</strong></div>
          </div>
          <button
            onClick={() => handleDelete(c.id)}
            style={{ background: 'none', border: '2px solid #000', padding: '4px 10px', fontFamily: 'Courier New', fontSize: '12px', cursor: 'pointer', textTransform: 'uppercase' }}
          >
            ✕
          </button>
        </div>
      ))}

      <hr className="wf-divider" />

      {showForm ? (
        <div className="wf-card">
          <div className="wf-section-title">Nueva Categoría</div>
          <div className="wf-form-group">
            <label className="wf-label">Nombre</label>
            <input className="wf-input" type="text" placeholder="Ej: Salud" value={newName} onChange={e => setNewName(e.target.value)} />
          </div>
          <div className="wf-form-group">
            <label className="wf-label">Presupuesto (€)</label>
            <input className="wf-input" type="number" min="1" placeholder="0.00" value={newBudget} onChange={e => setNewBudget(e.target.value)} />
          </div>
          {error && (
            <div style={{ border: '2px solid #000', background: '#000', color: '#fff', padding: '6px 10px', marginBottom: '10px', fontSize: '12px', textTransform: 'uppercase' }}>
              ⚠ {error}
            </div>
          )}
          <button className="wf-btn" onClick={handleAdd}>Agregar</button>
          <button className="wf-btn-outline" style={{ marginTop: '8px' }} onClick={() => setShowForm(false)}>Cancelar</button>
        </div>
      ) : (
        <button className="wf-btn" onClick={() => setShowForm(true)}>
          + Agregar Categoría
        </button>
      )}
    </div>
  );
}