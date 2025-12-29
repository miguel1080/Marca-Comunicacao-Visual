import './BotaoPrincipal.css';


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