function Dashboard() {
  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>Bem-vindo ao sistema de gestão da Lavanderia Comercial.</p>

      <div className="cards-resumo">
        <div className="card-item">
          <h3>Pedidos em Andamento</h3>
          <p>12</p>
        </div>
        <div className="card-item">
          <h3>Prontos para Entrega</h3>
          <p>5</p>
        </div>
        <div className="card-item">
          <h3>Tipos de Lavagem</h3>
          <p>4</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
