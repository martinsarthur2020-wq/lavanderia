import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function buscarClientes() {
      const { data, error } = await supabase
        .from('clientes')
        .select('*')
        .order('nome')

      if (error) {
        alert('Erro ao consultar clientes: ' + error.message)
      } else {
        setClientes(data)
      }

      setCarregando(false)
    }

    buscarClientes()
  }, [])

  return (
    <div className="card">
      <h2>Clientes Cadastrados</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="4">Carregando clientes...</td>
            </tr>
          ) : clientes.length === 0 ? (
            <tr>
              <td colSpan="4">Nenhum cliente cadastrado.</td>
            </tr>
          ) : (
            clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.email}</td>
                <td>{cliente.telefone}</td>
                <td>
                  <button className="botao-acao">Editar</button>
                  <button className="botao-acao botao-excluir">Excluir</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Clientes