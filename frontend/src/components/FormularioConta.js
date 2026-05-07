import React, { useState } from 'react';
import '../styles/FormularioConta.css';

export default function FormularioConta({ onAdicionarConta }) {
  const [formData, setFormData] = useState({
    numero: '',
    agencia: '',
    saldo: '',
    tipo: 'Corrente'
  });

  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.numero || !formData.agencia || !formData.saldo) {
      setMensagem({ tipo: 'erro', texto: 'Preencha todos os campos!' });
      return;
    }

    setCarregando(true);
    setMensagem('');

    try {
      // Simula envio de dados (substitua pela sua API)
      await new Promise((resolve) => setTimeout(resolve, 500));

      onAdicionarConta(formData);

      setMensagem({ tipo: 'sucesso', texto: 'Conta criada com sucesso!' });
      setFormData({ numero: '', agencia: '', saldo: '', tipo: 'Corrente' });

      // Limpa mensagem após 3 segundos
      setTimeout(() => setMensagem(''), 3000);
    } catch (erro) {
      setMensagem({ tipo: 'erro', texto: 'Erro ao criar conta. Tente novamente.' });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <form className="formulario-conta" onSubmit={handleSubmit}>
      <h2>Criar Nova Conta</h2>

      {mensagem && (
        <div className={`mensagem-${mensagem.tipo}`}>
          {mensagem.texto}
        </div>
      )}

      <div className="campo-formulario">
        <label htmlFor="numero">Número da Conta:</label>
        <input
          id="numero"
          type="text"
          name="numero"
          value={formData.numero}
          onChange={handleChange}
          placeholder="Ex 1235-6"
          disabled={carregando}
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="agencia">Agência:</label>
        <input
          id="agencia"
          type="text"
          name="agencia"
          value={formData.agencia}
          onChange={handleChange}
          placeholder="Ex 0001"
          disabled={carregando}
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="saldo">Saldo:</label>
        <input
          id="saldo"
          type="number"
          name="saldo"
          value={formData.saldo}
          onChange={handleChange}
          placeholder="Ex 1000.00"
          step="0.01"
          disabled={carregando}
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="tipo">Tipo de Conta:</label>
        <select
          id="tipo"
          name="tipo"
          value={formData.tipo}
          onChange={handleChange}
          disabled={carregando}
        >
          <option>Corrente</option>
          <option>Poupança</option>
        </select>
      </div>

      <button type="submit" disabled={carregando}>
        {carregando ? 'Criando...' : 'Criar Conta'}
      </button>
    </form>
  );
}