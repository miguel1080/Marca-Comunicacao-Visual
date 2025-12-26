import './BotaoPrincipal.css';

// children aqui representa o texto dentro do botão (ex: "Entrar")
export default function BotaoPrincipal({ children, type = "button", onClick }) {
  return (
    <div className="botao-container">
      <button 
        className="botao-principal" 
        type={type} 
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
}