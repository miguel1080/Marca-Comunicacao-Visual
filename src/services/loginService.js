import api from './api.js'

export default async function login(event, dataForm, setMensagem){
 event.preventDefault();

 const { email, password } = dataForm;

if (!email || !password) {
        setMensagem("Por favor, preencha todos os campos obrigatórios.");
        return ; 
}


try {
        await api.post('/login', {
            email,
            password,
        });

        setMensagem("Usuário logado com sucesso!");
        return true; 
    }catch (err){
        console.error("Erro técnico:", err);
        const mensagemErro = err.response?.data?.message || "Erro ao conectar com o servidor.";
        setMensagem(mensagemErro);
        return false;
    }
}