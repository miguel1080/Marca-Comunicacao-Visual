import { useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import InputPadrao from '../../components/ui/InputPadrao.jsx'
import BotaoPrincipal from '../../components/ui/BotaoPrincipal.jsx'
import cadastrar from '../../services/cadastroService.js'



export default function CadastroForm({setMensagem}) {
  const navigate = useNavigate()

  const inputName = useRef(null)
  const inputEmail = useRef(null)
  const inputPassword = useRef(null)
  const inputConfirm = useRef(null)
  const inputBirthDate = useRef(null)
  const inputCPF = useRef(null)
  const inputPhone = useRef(null)

 async function handleSubmit(event) {
    
    const data = {
        name: inputName.current?.value,
        email: inputEmail.current?.value,
        password: inputPassword.current?.value,
        confirmPassword: inputConfirm.current?.value,
        birth_date: inputBirthDate.current?.value,
        cpf: inputCPF.current?.value,
        phone: inputPhone.current?.value
    };


    const sucesso = await cadastrar(event, data, setMensagem);
    if (sucesso) {
      navigate('/home');
    }
  } 
  
  return (
    <form className="form-animado cadastro-grid" onSubmit={handleSubmit}>
      
     
      <div className="grid-span-2" >
        <InputPadrao 
        label="Nome Completo" 
        id="nome" type="text" 
        placeholder="Seu nome"
        ref={inputName}
        />
      </div>
      
      <InputPadrao 
        label="Data de Nascimento" 
        id="birthDate" 
        type="date" 
        placeholder=" " 
        ref={inputBirthDate}
      />
      
      <InputPadrao 
      label="CPF"
       id="cpf" 
       type="text" 
       placeholder="000.000.000-00"
       ref={inputCPF}
       />

      <InputPadrao 
      label="Telefone" 
      id="telefone" 
      type="tel" 
      placeholder="(00) 00000-0000"
      ref={inputPhone}
      
      />

      
      <div className="grid-span-2">
        <InputPadrao 
        label="Email" 
        id="cad-email" 
        type="email" 
        placeholder="seu@email.com"
        ref={inputEmail}
        
        />
      </div>
      
     
      <InputPadrao 
      label="Senha" 
      id="cad-senha" 
      type="password" 
      placeholder="Senha"
      ref={inputPassword}
     
      />

      <InputPadrao 
      label="Confirmar" 
      id="cad-confirm" 
      type="password" 
      placeholder="Repita a senha"
      ref={inputConfirm}
      
      />

     
      <div className="btn-container">
        <BotaoPrincipal 
        type="submit"
        
        >
          Cadastrar
        </BotaoPrincipal>
      </div>

    </form>
  )
}