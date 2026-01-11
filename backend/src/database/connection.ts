import mysql, { PoolOptions } from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

// --- Configuração para ler arquivos no modo ESM ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const access: PoolOptions = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: "-03:00",
  dateStrings: true,
  multipleStatements: true, 
};

const pool = mysql.createPool(access);

console.log("\n📡 Pool de conexões com MySQL iniciado...");


async function initDb() {
  try {
    const connection = await pool.getConnection();

    
    const sqlPath = path.join(__dirname, "schema.sql");

    
    const sql = fs.readFileSync(sqlPath, "utf8");

   
    await connection.query("SET time_zone = '-03:00'");
    await connection.query(sql);
    
    console.log("✅ Tabelas sincronizadas com sucesso!");
    
    connection.release();
  } catch (error) {
    console.error("❌ Erro ao inicializar o banco de dados:", error);
  }
}


initDb();

export default pool;