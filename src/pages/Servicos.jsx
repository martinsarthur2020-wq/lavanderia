function Servicos() {
  return (
    <div className="card">
      <h2>Tipos de Lavagem</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Serviço</th>
            <th>Descrição</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Lavagem Simples</td>
            <td>Roupas do dia a dia (por kg)</td>
            <td>R$ 15,00</td>
          </tr>
          <tr>
            <td>Lavagem a Seco</td>
            <td>Ternos, vestidos e peças delicadas</td>
            <td>R$ 45,00</td>
          </tr>
          <tr>
            <td>Edredom e Cobertor</td>
            <td>Lavagem pesada e secagem completa</td>
            <td>R$ 35,00</td>
          </tr>
          <tr>
            <td>Passadoria</td>
            <td>Apenas passar roupas (por peça)</td>
            <td>R$ 8,00</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Servicos
