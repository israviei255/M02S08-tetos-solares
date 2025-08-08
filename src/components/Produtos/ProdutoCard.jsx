import './ProdutoCard.css';

function ProdutoCard({img, nome, descricao}) {
    return (
       <li className='produto'>
            <img src={img} alt="imagem-produto" />
            <h3>{nome}</h3>
            <p>{descricao}</p>
       </li>
    )
}

export default ProdutoCard;