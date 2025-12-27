import api from './api.js'

export default async function cadastrar(event, dataForm, setMensagem) {
    event.preventDefault(); 

    
    const { name, email, password, confirmPassword, birth_date, cpf, phone } = dataForm;

    if (!name || !email || !password || !cpf) {
        setMensagem("Por favor, preencha todos os campos obrigatórios.");
        return; 
    }

    
    if (password !== confirmPassword) {
        setMensagem("As senhas não coincidem!");
        return false;
    }

    
    try {
        await api.post('/cadastro', {
            name,
            email,
            password,
            birth_date,
            cpf,
            phone,
        });
        
        setMensagem("Usuário cadastrado com sucesso!");
       
        return true; 

    } catch (err) {
        console.error("Erro técnico:", err);
        const mensagemErro = err.response?.data?.message || "Erro ao conectar com o servidor.";
        setMensagem(mensagemErro);
        return false;
    }
}