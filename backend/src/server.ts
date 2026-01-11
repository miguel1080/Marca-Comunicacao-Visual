import dotenv from 'dotenv';
import app from "./app.js";
import db from "./database/connection.js"; 

dotenv.config();

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {

    await db.query("SELECT 1");
    console.log("✅ Banco de dados conectado com sucesso!");

  
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`🔗 Link: http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Falha crítica ao iniciar o servidor:", error);
    process.exit(1);
  }
}

startServer();