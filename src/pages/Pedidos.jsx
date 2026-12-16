function Pedidos() {
  return (
    <div className="card">
      <h2>Controle de Pedidos</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Nº Pedido</th>
            <th>Cliente</th>
            <th>Serviço</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>#101</td>
            <td>Maria Silva</td>
            <td>Lavagem Simples</td>
            <td>Em lavagem</td>
          </tr>
          <tr>
            <td>#102</td>
            <td>Carlos Souza</td>
            <td>Lavagem a Seco</td>
            <td>Pronto</td>
          </tr>
          <tr>
            <td>#103</td>
            <td>Ana Oliveira</td>
            <td>Edredom e Cobertor</td>
            <td>Entregue</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Pedidos