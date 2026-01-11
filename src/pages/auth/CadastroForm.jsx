import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import InputMain from "../../components/ui/InputMain.jsx";
import ButtonMain from "../../components/ui/ButtonMain.jsx";
import cadastrar from "../../services/cadastroService.js";
import { useLoading } from "../../context/LoadingContext.jsx";

export default function CadastroForm({ setMensagem }) {
  const navigate = useNavigate();

  const inputName = useRef(null);
  const inputEmail = useRef(null);
  const inputPassword = useRef(null);
  const inputConfirm = useRef(null);
  const inputBirthDate = useRef(null);
  const inputCPF = useRef(null);
  const inputPhone = useRef(null);
  const { setIsLoading } = useLoading();

  async function handleSubmit(event) {
    setIsLoading(true);

    const data = {
      name: inputName.current?.value,
      email: inputEmail.current?.value,
      password: inputPassword.current?.value,
      confirmPassword: inputConfirm.current?.value,
      birth_date: inputBirthDate.current?.value,
      cpf: inputCPF.current?.value,
      phone: inputPhone.current?.value,
    };

    try {
      const sucesso = await cadastrar(event, data, setMensagem);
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
    <form className="form-animado cadastro-grid" onSubmit={handleSubmit}>
      <div className="grid-span-2">
        <InputMain
          label="Nome Completo"
          id="nome"
          type="text"
          placeholder="Seu nome"
          ref={inputName}
        />
      </div>

      <InputMain
        label="Data de Nascimento"
        id="birthDate"
        type="date"
        placeholder=" "
        ref={inputBirthDate}
      />

      <InputMain
        label="CPF"
        id="cpf"
        type="text"
        placeholder="000.000.000-00"
        ref={inputCPF}
      />

      <InputMain
        label="Telefone"
        id="telefone"
        type="tel"
        placeholder="(00) 00000-0000"
        ref={inputPhone}
      />

      <div className="grid-span-2">
        <InputMain
          label="Email"
          id="cad-email"
          type="email"
          placeholder="seu@email.com"
          ref={inputEmail}
        />
      </div>

      <InputMain
        label="Senha"
        id="cad-senha"
        type="password"
        placeholder="Senha"
        ref={inputPassword}
      />

      <InputMain
        label="Confirmar"
        id="cad-confirm"
        type="password"
        placeholder="Repita a senha"
        ref={inputConfirm}
      />

      <div className="btn-container">
        <ButtonMain type="submit">Cadastrar</ButtonMain>
      </div>
    </form>
  );
}
