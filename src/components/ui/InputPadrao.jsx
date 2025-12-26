import React, { forwardRef } from 'react'; // Importe forwardRef
import './InputPadrao.css';

// Envolva o componente com forwardRef
const InputPadrao = forwardRef(({ label, id, type, placeholder, ...props }, ref) => {  
  return (
    <div className="input-padrao-group">
      <label htmlFor={id}>{label}</label>
      <input 
        ref={ref} // Agora o ref vai funcionar corretamente
        type={type} 
        id={id} 
        placeholder={placeholder} 
        {...props} 
      />
    </div>
  );
});

export default InputPadrao;