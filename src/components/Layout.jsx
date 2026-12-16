import { Link, Outlet, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

function Layout() {
  const navigate = useNavigate()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <div className="sistema-container">
      <header className="cabecalho">
        <h1>Lavanderia CleanBlue</h1>
        <button className="btn-sair" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <div className="corpo-sistema">
        <aside className="menu-lateral">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/servicos">Tipos de Lavagem</Link>
          <Link to="/clientes">Clientes</Link>
          <Link to="/pedidos">Pedidos</Link>
        </aside>

        <main className="conteudo-principal">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout