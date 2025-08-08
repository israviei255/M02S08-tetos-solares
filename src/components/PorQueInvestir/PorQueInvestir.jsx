import './PorQueInvestir.css';
import MotivoParaInvestir from './MotivoParaInvestir';

function PorQueInvestir() {
    return (
        <article id="por-que-investir-artigo">
            <h2 id="por-que-investir">Por que investir em Energia Solar?</h2>
            <ul id="motivos">
                <MotivoParaInvestir motivo="Redução da Conta" descricao="Economize até 90% na conta de energia elétrica"/>
                <MotivoParaInvestir motivo="Sustentabilidade" descricao="Energia limpa e renovável, ajudando o planeta"/>
                <MotivoParaInvestir motivo="Valorização do Imóvel" descricao="Residências com placas solares aumentam até 10% no valor de mercado"/>
                <MotivoParaInvestir motivo="Retorno Garantido" descricao="Payback em 4-6 anos e economia mensal garantida"/>
            </ul>
        </article>
    )
}

export default PorQueInvestir;