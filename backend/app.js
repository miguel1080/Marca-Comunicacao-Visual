import express from 'express';
import cors from 'cors';
import db from './database/db.js';
import { ValidateName } from './services/ValidateName.js';
import { validatePassword, hashPassword, checkPassword } from './services/ValidatePassword.js';
import { validateBirthDate } from './services/ValidateBirthDate.js';
import { validatePhone } from './services/Validatephone.js';
import { validateCPF } from './services/ValidateCPF.js';
import { validateEmail } from './services/ValidateEmail.js';


const port = 3000;
const app = express();

app.use(express.json());
app.use(cors());





app.post('/cadastro', async (req, res) => {

    const { password, confirmPassword, email, name, birth_date, phone, cpf } = req.body;

    const nameValidation = ValidateName(name);
    if (!nameValidation.isValid) {
        return res.status(400).json({ message: nameValidation.error });
    }
    const CleanName = nameValidation.cleanName;



    const passwordValidation = validatePassword(password, confirmPassword);
    if (!passwordValidation.isValid) {
        return res.status(400).json({ message: passwordValidation.error });
    }



    const dateValidation = validateBirthDate(birth_date);
    if (!dateValidation.isValid) {
        return res.status(400).json({ message: dateValidation.error });
    }
    const CleanDate = dateValidation.cleanDate;




    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.isValid) {
        return res.status(400).json({ message: phoneValidation.error });
    }
    const CleanPhone = phoneValidation.cleanPhone;





    const cpfValidation = validateCPF(cpf);
    if (!cpfValidation.isValid) {
        return res.status(400).json({ message: cpfValidation.error });
    }
    const CleanCPF = cpfValidation.cleanCPF;





    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
        return res.status(400).json({ message: emailValidation.error });
    }
    const CleanEmail = emailValidation.cleanEmail;




    if (!name || !email || !password || !cpf || !birth_date) {
        return res.status(400).json({ message: "Preencha todos os campos obrigatórios!" });
    }


    try {
        const passwordHash = await hashPassword(password);

        const query = `
        INSERT INTO users (password, email, name, birth_date, phone, cpf) 
        VALUES (?, ?, ?, ?, ?, ?)`;

        await db.query(query, [passwordHash, CleanEmail, CleanName, CleanDate, CleanPhone, CleanCPF]);
        res.status(201).json({ message: "Usuário cadastrado com sucesso!" });

    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') {
            if (err.sqlMessage.includes('email')) {
                return res.status(400).json({ message: "Este e-mail já está sendo usado por outra pessoa." });
            }
            if (err.sqlMessage.includes('cpf')) {
                return res.status(400).json({ message: "Este CPF já está cadastrado." });
            }
            return res.status(400).json({ message: "Dados já existentes no sistema." });
        }
        return res.status(500).json({ message: "Erro interno ao cadastrar." });
    }
});










app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Preencha email e senha para entrar." });
    }

   
    const query = `SELECT * FROM users WHERE email = ?`;

    try {
      
        const [rows] = await db.query(query, [email]);

        if (rows.length > 0) {
            const user = rows[0];

            
            const isMatch = await checkPassword(password, user.password);

            if (isMatch) {
                
                res.status(200).json({
                    message: `Bem-vindo de volta, ${user.name}!`,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        entrar: true
                    }
                });
            } else {
                
                res.status(401).json({ message: "Email ou senha incorretos." });
            }

        } else {
           
            res.status(401).json({ message: "Email ou senha incorretos." });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao tentar fazer login." });
    }
});



app.post('/reset-senha', async (req, res) => {
    const { email, newPassword, confirmNewPassword } = req.body;


    if (!email || !newPassword || !confirmNewPassword) {
        return res.status(400).json({ message: "Informe o email, a nova senha e a confirmação." });
    }


    const passValidation = validatePassword(newPassword, confirmNewPassword);

    if (!passValidation.isValid) {
        return res.status(400).json({ message: passValidation.error });
    }

    try {
       
        const [userCheck] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (userCheck.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado." });
        }

        
        const newPasswordHash = await hashPassword(newPassword);

        
        const query = `UPDATE users SET password = ? WHERE email = ?`;

        await db.query(query, [newPasswordHash, email]);

        res.status(200).json({ message: "Senha alterada com sucesso! Tente logar agora." });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao redefinir senha." });
    }
});






app.get('/', async (req, res) => {
    const query = `SELECT * FROM users`;

    try {
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(400).send('Erro ao buscar dados: ' + err.message);
    }
});




app.delete('/', async (req, res) => {
    const query = `DELETE FROM users`;

    try {
        await db.query(query);
        res.json({ message: "Todos os usuários foram deletados." });
    } catch (err) {
        console.error(err);
        res.status(500).send('Erro ao deletar.');
    }
});














app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});