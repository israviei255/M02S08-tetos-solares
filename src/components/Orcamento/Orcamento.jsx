import './Orcamento.css';

function Orcamento() {
    return (
        <article id='solite-orcamento'>
            <h2 id="orcamento">Solicite seu Orçamento</h2>
            <form>
                <input type="text" name="nome" id="nome" placeholder="Seu nome"/>
                <input type="email" name="email" id="email" placeholder="Seu e-mail"/>
                <input type="tel" name="tel" id="tel" placeholder="Seu telefone" pattern="\(\d{2}\)\s?\d{4,5}-\d{4}"/>
                <input type="text" name="tipo-sistema" id="tipo-sistema" placeholder="Sistema utilizado"/>
                <textarea name="descricao" id="descricao" placeholder='Descreva seu projeto (área, localização, etc...)'></textarea>
                <button>Enviar</button>
            </form>
        </article>
    )
}

export default Orcamento;