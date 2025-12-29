import api from './api.js'

export default async function login(event, dataForm, setMensagem){
    event.preventDefault();

    // Não validamos nada aqui, apenas enviamos
    const { email, password } = dataForm;

    try {
        const response = await api.post('/login', {
            email,
            password,
        });

        // SUCESSO: Pegamos a mensagem que veio do backend (app.js)
        setMensagem(response.data.message); 
        return true; 

    } catch (err) {
        console.error("Erro:", err);
        // ERRO: Pegamos a mensagem de erro que veio do backend
        const mensagemErro = err.response?.data?.message || "Erro de conexão.";
        setMensagem(mensagemErro);
        return false;
    }
}