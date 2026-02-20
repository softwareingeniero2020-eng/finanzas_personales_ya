import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

export default function LogMovement() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const categories: Category[] = JSON.parse(localStorage.getItem(`fp_categories_${user?.id}`) || '[]');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Ingresa un monto válido mayor que 0.');
      return;
    }
    if (!category) {
      setError('Selecciona una categoría.');
      return;
    }
    if (!date) {
      setError('Selecciona una fecha.');
      return;
    }

    const movements: Movement[] = JSON.parse(localStorage.getItem(`fp_movements_${user?.id}`) || '[]');
    const newMovement: Movement = {
      id: Date.now().toString(),
      type,
      amount: parseFloat(amount),
      category,
      date,
      description,
    };
    movements.push(newMovement);
    localStorage.setItem(`fp_movements_${user?.id}`, JSON.stringify(movements));
    navigate('/');
  };

  return (
    <div>
      <h2 className="wf-section-title">Registrar Movimiento</h2>

      {/* Type selector */}
      <div className="wf-radio-group">
        <div
          className={`wf-radio-option${type === 'expense' ? ' selected' : ''}`}
          onClick={() => setType('expense')}
        >
          Gasto
        </div>
        <div
          className={`wf-radio-option${type === 'income' ? ' selected' : ''}`}
          onClick={() => setType('income')}
        >
          Ingreso
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="wf-form-group">
          <label className="wf-label">Monto (€)</label>
          <input
            className="wf-input"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>

        <div className="wf-form-group">
          <label className="wf-label">Categoría</label>
          <select
            className="wf-select"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="">-- Seleccionar --</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="wf-form-group">
          <label className="wf-label">Fecha</label>
          <input
            className="wf-input"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <div className="wf-form-group">
          <label className="wf-label">Descripción (opcional)</label>
          <textarea
            className="wf-input"
            placeholder="Descripción del movimiento..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {error && (
          <div style={{ border: '2px solid #000', background: '#000', color: '#fff', padding: '8px 12px', marginBottom: '14px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ⚠ {error}
          </div>
        )}

        <button className="wf-btn" type="submit">
          Guardar Movimiento
        </button>

        <button
          type="button"
          className="wf-btn-outline"
          style={{ marginTop: '8px' }}
          onClick={() => navigate(-1)}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}