import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import InputMain from "../../components/ui/InputMain.jsx";
import ButtonMain from "../../components/ui/ButtonMain.jsx";
import login from "../../services/loginService.js";
import { useLoading } from "../../context/LoadingContext.jsx";

export default function LoginForm({ setMensagem }) {
  const navigate = useNavigate();
  const inputEmail = useRef(null);
  const inputPassword = useRef(null);
  const { setIsLoading } = useLoading();

  async function handleSubmit(event) {
    const data = {
      email: inputEmail.current?.value,
      password: inputPassword.current?.value,
    };
    setIsLoading(true);

    try {
      const sucesso = await login(event, data, setMensagem);

      if (sucesso) {
        setTimeout(() => {
          navigate("/home");
          setIsLoading(false);
        }, 1000);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  }

  return (
    <form className="form-animado" onSubmit={handleSubmit}>
      <InputMain
        label="Email"
        id="login-email"
        type="email"
        ref={inputEmail}
        placeholder="Digite seu email"
      />

      <InputMain
        label="Senha"
        id="login-password"
        type="password"
        placeholder="Digite sua senha"
        ref={inputPassword}
      />

      <ButtonMain type="submit">Entrar</ButtonMain>
    </form>
  );
}
