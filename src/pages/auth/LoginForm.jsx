import { useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import InputPadrao from '../../components/ui/InputPadrao.jsx'
import BotaoPrincipal from '../../components/ui/BotaoPrincipal.jsx'
import login from '../../services/loginService.js'

export default function LoginForm({setMensagem}) {
const navigate = useNavigate()
const inputEmail = useRef(null)
const inputPassword = useRef(null)


async function handleSubmit(event) {
    const data = {        
        email: inputEmail.current?.value,
        password: inputPassword.current?.value,
    };

     const sucesso = await login(event, data, setMensagem); 
    
    // 3. Se o login funcionar, navegue!
    if (sucesso) {
       navigate('/home');
    }
  }


  return (
    <form className="form-animado" onSubmit={handleSubmit}>
      <InputPadrao 
        label="Email" 
        id="login-email" 
        type="email"
        ref={inputEmail}
        placeholder="Digite seu email" 
      />
      
      <InputPadrao 
        label="Senha" 
        id="login-password" 
        type="password"
        placeholder="Digite sua senha"
        ref={inputPassword}
      />

      <BotaoPrincipal 
      type="submit"
      
      >
        Entrar
      </BotaoPrincipal>

    </form>
  )
}