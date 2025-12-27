import express from 'express';
import cors from 'cors';
import db from './database/db.js';



const port = 3000;
const app = express();

app.use(express.json());
app.use(cors());













app.post('/cadastro', async (req, res) => {
    const { password, email, name, birth_date, phone, cpf } = req.body;
    const query = `
    INSERT INTO users (password, email, name, birth_date, phone, cpf) 
    VALUES (?, ?, ?, ?, ?, ?)`;

  try { 
    const result = await db.query(query, [password, email, name, birth_date, phone, cpf]);
      res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
      console.log("Usuário cadastrado com sucesso!" + name);
      console.log(result);

  }catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Email ou CPF já cadastrados." });
        }
    
  }

    
    });










app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const query = `SELECT * FROM users WHERE email = ? AND password = ?`;

    try {
        // O MySQL retorna um array de arrays. O primeiro item [rows] são os dados.
        const [rows] = await db.query(query, [email, password]);

        // Se o array rows tiver algo, o usuário existe
        if (rows.length > 0) {
            const user = rows[0]; // Pegamos o primeiro usuário encontrado
            console.log("usuario com nome: "+ user.name +" e id: "+ user.id +" logado");
            res.status(200).json({ 
                message: "Login realizado com sucesso!",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    entrar: true 
                }
            });
        } else {
            res.status(401).json({ 
                message: "Email ou senha incorretos.",
                user: { entrar: false }
            });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Erro interno no servidor." });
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
    const query = `DELETE FROM users`; // MySQL não usa 'DELETE *', apenas 'DELETE'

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