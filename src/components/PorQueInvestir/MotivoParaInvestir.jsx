import './MotivoParaInvestir.css';

function MotivoParaInvestir({motivo, descricao}) {
    return (
       <li className="motivoParaInvestir">
            <h3>{motivo}</h3>
            <p>{descricao}</p>
       </li>
    )
}

export default MotivoParaInvestir;