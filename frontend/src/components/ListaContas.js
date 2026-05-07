import React from 'react';
import '../styles/ListaContas.css';

export default function ListaContas({ contas }) {
  if (!contas || contas.length === 0) {
    return (
      <div className="lista-contas">
        <div className="lista-contas-header">
          <h2>Contas Cadastradas</h2>
          <span className="badge-contador">0 conta(s)</span>
        </div>
        <div className="lista-vazia">
          <span className="lista-vazia-icone">🏦</span>
          <p>Nenhuma conta cadastrada ainda.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lista-contas">
      <div className="lista-contas-header">
        <h2>Contas Cadastradas</h2>
        <span className="badge-contador">{contas.length} conta(s)</span>
      </div>

      <div className="tabela-wrapper">
        <table className="tabela-contas">
          <thead>
            <tr>
              <th>Número</th>
              <th>Agência</th>
              <th>Tipo</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {contas.map((conta, index) => (
              <tr key={index}>
                <td>{conta.numero}</td>
                <td>{conta.agencia}</td>
                <td>
                  <span className={`badge-tipo ${conta.tipo.toLowerCase()}`}>
                    {conta.tipo}
                  </span>
                </td>
                <td className={parseFloat(conta.saldo) >= 0 ? 'saldo-positivo' : 'saldo-negativo'}>
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(parseFloat(conta.saldo))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}