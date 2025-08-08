import './SobreNos.css';
import TetoSolar from '../../assets/imagens/teto-solar.webp';

function SobreNos() {
    return (
        <article id="sobre-nos-artigo">
            <h2 id="sobre-nos">Sobre Nós</h2>
            
            
            <img src={TetoSolar} alt="teto-solar" />

            <p>
                Somos a Energia Solar 365, referência em projetos sustentáveis.
                Instalamos e gerenciamos sistemas residenciais, comerciais e rurais com 
                alta eficiência e confiabilidade.
            </p>
            <h3 id="titulo-dados-mercado">Dados do Mercado Brasileiro (até 2025)</h3>
            <ul>
                <li><strong>Economia na conta de luz:</strong> até 90%</li>
                <li><strong>Payback médio:</strong> 4 a 6 anos</li>
                <li><strong>Redução de CO²:</strong> ~1,5 tCO² por sistema/ano</li>
                <li><strong>Sistemas conectados:</strong> mais de 400.000 (fonte: ANEEL, abril/2025)</li>
            </ul>
        </article>
    )
}

export default SobreNos;