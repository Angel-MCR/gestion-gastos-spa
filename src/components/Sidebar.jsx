import { NavLink } from 'react-router-dom'

const links = [
  { to: '/movimientos', label: 'Movimientos' },
  { to: '/graficas', label: 'Graficas de ahorro' },
  { to: '/perfil', label: 'Perfil' },
  { to: '/ajustes', label: 'Ajustes' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h1>Gestion de Gastos</h1>
      <p className="sidebar-subtitle">Panel financiero en tiempo real</p>
      <nav className="menu">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'menu-item active' : 'menu-item')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
