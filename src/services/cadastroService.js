import api from "./api.js";

export default async function cadastrar(event, dataForm, setMensagem) {
  event.preventDefault();

  const { name, email, password, confirmPassword, birth_date, cpf, phone } =
    dataForm;

  try {
    const response = await api.post("/cadastro", {
      name,
      email,
      password,
      confirmPassword,
      birth_date,
      cpf,
      phone,
    });

    setMensagem(response.data.message);
    return true;
  } catch (err) {
    console.error("Erro:", err);

    const mensagemErro = err.response?.data?.message || "Erro ao conectar.";
    setMensagem(mensagemErro);
    return false;
  }
}
