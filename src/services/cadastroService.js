import api from './api.js'

export default async function cadastrar(event, dataForm) {
    event.preventDefault(); // Impede o recarregamento da página

    // 1. Desestruturação para facilitar a leitura
    const { name, email, password, confirmPassword, birthDate, cpf, phone } = dataForm;

    if (!name || !email || !password || !cpf) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return; 
    }

    // 3. Lógica de Validação: Senhas iguais
    if (password !== confirmPassword) {
        alert("As senhas não coincidem!");
        return;
    }

    // 4. Lógica de Envio para a API
    try {
        await api.post('/cadastro', {
            name,
            email,
            password,
            birthDate,
            cpf,
            phone,
        });
        
        alert("Usuário cadastrado com sucesso!");
        // Aqui você poderia retornar 'true' se quiser que o form limpe os campos
        return true; 

    } catch (err) {
        console.error("Erro técnico:", err);
        const mensagemErro = err.response?.data?.message || "Erro ao conectar com o servidor.";
        alert(mensagemErro);
        return false;
    }
}