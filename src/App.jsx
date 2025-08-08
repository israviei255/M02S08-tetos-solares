import './App.css';
import Header from './components/Header/Header';
import Navbar from './components/NavBar/NavBar';
import SobreNos from './components/SobreNos/SobreNos';
import PorQueInvestir from './components/PorQueInvestir/PorQueInvestir';
import Produtos from './components/Produtos/Produtos';
import Orcamento from './components/Orcamento/Orcamento';
import Rodape from './components/Rodape/Rodape';

function App() {

  return (
    <div>
      <header>
        <Header />
        <Navbar />
      </header>
      
      <main>
        <SobreNos />
        <PorQueInvestir />
        <Produtos />
        <Orcamento />
      </main>
      <Rodape />
    </div>
  )
}

export default App;
