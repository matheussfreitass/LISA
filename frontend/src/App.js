import './App.css';
import { useState ,useRef} from 'react';
import ListaContas from './components/ListaContas';
import FormularioConta from './components/FormularioConta';

function App() {
//Referência para atualizar a lista de contas
const listaContasRef = useRef();

//Função para atualizar a lista de contas
const handleContaCriada = (novaConta) => {
  //aqui voce adiciona logica para atualizar a lista
  console.log('Nova conta criada:', novaConta);
  
  //Você pode recarregar a página ou fazer refresh da lista
  window.location.reload(); // Simples, mas recarrega toda a página
}
 
  return (
    <div className="App">
      <header className="header">
        <h1>🏦 Sistema Bancário</h1>
        <p>Gerenciamento de Contas bancárias</p>
      </header>
      <div className="container">
      <FormularioConta onContaCriada={handleContaCriada} />
      <ListaContas />  
    </div>
    </div>
  );
}

export default App;
