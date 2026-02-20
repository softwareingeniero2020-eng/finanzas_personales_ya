import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
    <path d="M3 9L12 2l9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const ListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);
const BudgetIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
    <rect x="2" y="3" width="20" height="14" /><line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" width="22" height="22">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const pageTitle = () => {
    const map: Record<string, string> = {
      '/': 'INICIO',
      '/movements': 'MOVIMIENTOS',
      '/budget': 'PRESUPUESTO',
      '/profile': 'PERFIL',
      '/log-movement': 'AGREGAR',
      '/categories': 'CATEGORÍAS',
      '/statistics': 'ESTADÍSTICAS',
      '/alerts': 'ALERTAS',
    };
    return map[location.pathname] || 'FINANZAS YA';
  };

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px', maxWidth: '400px', margin: '0 auto' }}>
      <div style={{ border: '3px solid #000', padding: '32px 24px' }}>
        <h1 className="wf-title">{pageTitle()}</h1>

        <main>
          {children}
        </main>

        <nav className="wf-nav-bottom">
          <NavLink to="/" end className={({ isActive }) => `wf-nav-item${isActive ? ' active' : ''}`}>
            <HomeIcon />
            Inicio
          </NavLink>
          <NavLink to="/movements" className={({ isActive }) => `wf-nav-item${isActive ? ' active' : ''}`}>
            <ListIcon />
            Movimientos
          </NavLink>
          <NavLink to="/budget" className={({ isActive }) => `wf-nav-item${isActive ? ' active' : ''}`}>
            <BudgetIcon />
            Presupuesto
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `wf-nav-item${isActive ? ' active' : ''}`}>
            <UserIcon />
            Perfil
          </NavLink>
        </nav>
      </div>
    </div>
  );
}