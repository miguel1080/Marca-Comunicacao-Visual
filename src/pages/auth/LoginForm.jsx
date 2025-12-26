
import InputPadrao from '../../components/ui/InputPadrao.jsx'
import BotaoPrincipal from '../../components/ui/BotaoPrincipal.jsx'


export default function LoginForm() {



  return (
    <form className="form-animado">
      <InputPadrao 
        label="Email" 
        id="login-email" 
        type="email"
        
        placeholder="Digite seu email" 
      />
      
      <InputPadrao 
        label="Senha" 
        id="login-password" 
        type="password"
        placeholder="Digite sua senha" 
      />

      <BotaoPrincipal type="submit"  >
        Entrar
      </BotaoPrincipal>
    </form>
  )
}