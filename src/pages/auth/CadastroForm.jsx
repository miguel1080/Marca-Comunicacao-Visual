import { useRef } from 'react'
import InputPadrao from '../../components/ui/InputPadrao.jsx'
import BotaoPrincipal from '../../components/ui/BotaoPrincipal.jsx'
import api from '../../services/api.js'
import cadastrar from '../../services/cadastroService.js'



export default function CadastroForm() {
  
  const inputName = useRef(null)
  const inputEmail = useRef(null)
  const inputPassword = useRef(null)
  const inputConfirm = useRef(null)
  const inputBirthDate = useRef(null)
  const inputCPF = useRef(null)
  const inputPhone = useRef(null)

 function handleSubmit(event) {
    // Montamos um objeto simples apenas com os valores atuais
    const dada = {
        name: inputName.current?.value,
        email: inputEmail.current?.value,
        password: inputPassword.current?.value,
        confirmPassword: inputConfirm.current?.value,
        birthDate: inputBirthDate.current?.value,
        cpf: inputCPF.current?.value,
        phone: inputPhone.current?.value
    };

    // Passamos o evento e o objeto de dados para o serviço
    cadastrar(event, data);
  }
  
  return (
    <form className="form-animado cadastro-grid">
      
     
      <div className="grid-span-2">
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
        placeholder=" " // Espaço vazio ajuda no layout do date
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
        onClick={handleSubmit}
        >
          Cadastrar
        </BotaoPrincipal>
      </div>

    </form>
  )
}