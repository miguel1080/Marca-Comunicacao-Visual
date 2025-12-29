import { useState } from 'react'
import './Auth.css'
import Logo from '../../assets/LogoMarca2.svg' 
import ToggleSwitch from '../../components/toggleSwitch/ToggleSwitch.jsx'
import AuthCard from '../../components/authCard/AuthCard.jsx'
import LogoFloat from '../../components/logoFloat/LogoFloat.jsx'
import Notification from '../../components/notification/Notification.jsx'
import LoginForm from './LoginForm.jsx'
import CadastroForm from './CadastroForm.jsx'


function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const [mensagem, setMensagem] = useState("");

  return (

    
      <main className={!isLogin ? 'modo-cadastro' : ''}> 
        
        <Notification 
            texto={mensagem} 
            aoFechar={() => setMensagem("")} 
        />
        
        <section className="esquerda slide-in-left">
            <LogoFloat />
            <h1>Marca</h1>
            <p>Comunicação Visual</p>
        </section>
      
       
        <section className="direita slide-in-right">
            <AuthCard>
                <div className={`switch-wrapper ${isLogin ? 'posicao-login' : 'posicao-cadastro'}`}>
                    <ToggleSwitch 
                        labelLeft="Login" 
                        labelRight="Cadastro" 
                        state={isLogin} 
                        setState={setIsLogin} 
                    />
                </div>
                
                <div 
                    className="header" 
                    key={isLogin ? 'header-login' : 'header-cadastro'}
                    > 
                    <img src={Logo} alt="logo da marca" /> 
                    <h2 className="titulo-auth">{isLogin ? 'Login' : 'Cadastro'}</h2>
              </div>

              
                <div key={isLogin ? 'login' : 'cadastro'} className="anime-wrapper">
                    {isLogin ? <LoginForm setMensagem={setMensagem} /> : <CadastroForm setMensagem={setMensagem} />}
                </div>
                
            </AuthCard>
        </section>
      </main>
  )
}

export default Auth