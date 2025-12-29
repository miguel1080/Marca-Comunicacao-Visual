import api from './api.js'

export default async function cadastrar(event, dataForm, setMensagem) {
    event.preventDefault(); 

    // Extraímos os dados
    const { name, email, password, confirmPassword, birth_date, cpf, phone } = dataForm;

    // Nota: Removemos todos os IFs de validação daqui. 
    // O backend vai devolver erro 400 se faltar algo.

    try {
        // Enviamos TUDO para o backend, inclusive o confirmPassword
        const response = await api.post('/cadastro', {
            name,
            email,
            password,
            confirmPassword, // Enviando para o backend conferir
            birth_date,
            cpf,
            phone,
        });
        
        // SUCESSO: Usa a mensagem do backend ("Usuário cadastrado com sucesso!")
        setMensagem(response.data.message);
        return true; 

    } catch (err) {
        console.error("Erro:", err);
        // ERRO: Usa a mensagem do backend ("Preencha todos os campos", "Senhas não batem", etc)
        const mensagemErro = err.response?.data?.message || "Erro ao conectar.";
        setMensagem(mensagemErro);
        return false;
    }
}