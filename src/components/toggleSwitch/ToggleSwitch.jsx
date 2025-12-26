import './ToggleSwitch.css'

export default function ToggleSwitch({ labelLeft, labelRight, state, setState }) {
  
  // Função que inverte o estado atual
  const toggle = () => {
    setState(!state);
  };

  return (
    <div className="toggle-container" onClick={toggle}>
      
      {/* CORREÇÃO: Se state for TRUE (Login), fica na esquerda. Se for FALSE, vai pra direita */}
      <div className={`toggle-slider ${state ? 'slide-left' : 'slide-right'}`}></div>

      {/* CORREÇÃO: Se state for TRUE, o texto da esquerda fica ativo (branco) */}
      <div className={`toggle-label ${state ? 'active-text' : 'inactive-text'}`}>
        {labelLeft}
      </div>
      
      {/* CORREÇÃO: Se state for TRUE, o texto da direita fica inativo (azul) */}
      <div className={`toggle-label ${!state ? 'active-text' : 'inactive-text'}`}>
        {labelRight}
      </div>

    </div>
  )
}