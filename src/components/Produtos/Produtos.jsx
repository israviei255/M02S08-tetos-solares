import './Produtos.css';
import ProdutoCard from './ProdutoCard';
import PlacaSolar from '../../assets/imagens/placa-solar.png';
import KitSolar from '../../assets/imagens/kit-solar.jpg';
import InversorSolar from '../../assets/imagens/inversor-solar.png'

function Produtos() {
    return (
        <article id='produtos-artigo'>
            <h2 id="nossos-produtos">Nossos Produtos</h2>
            <ul id="produtos">
               <ProdutoCard img={PlacaSolar} nome="Placa Solar 400 W" descricao="Alta eficiência para usa residencial e comercial."/>
               <ProdutoCard img={KitSolar} nome="Kit Solar Completo" descricao="Inclui placas, inversor, estrutura, cabos e instalação profissional."/>
               <ProdutoCard img={InversorSolar} nome="Inversor Solar" descricao="Transforma energia solar em energia elétrica para sua casa"/>
            </ul>
        </article>
    )
}

export default Produtos;