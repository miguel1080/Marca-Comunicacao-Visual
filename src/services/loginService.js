import api from "./api.js";

export default async function login(event, dataForm, setMensagem) {
  event.preventDefault();

  const { email, password } = dataForm;

  try {
    const response = await api.post("/login", {
      email,
      password,
    });

    setMensagem(response.data.message);
    return true;
  } catch (err) {
    console.error("Erro:", err);

    const mensagemErro = err.response?.data?.message || "Erro de conexão.";
    setMensagem(mensagemErro);
    return false;
  }
}
