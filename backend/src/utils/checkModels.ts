import dotenv from "dotenv";

// Carrega o .env (certifique-se de estar rodando da raiz ou ajuste o caminho)
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;
const URL = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

async function listModels() {
  if (!API_KEY) {
    console.error("❌ ERRO: Chave API não encontrada no .env");
    return;
  }

  try {
    console.log("🔄 Consultando modelos disponíveis...");
    const response = await fetch(URL);
    const data = await response.json();

    if (data.models) {
      console.log("\n✅ Modelos Disponíveis para sua Chave:");
      console.table(
        data.models
          .filter((m: any) => m.name.includes("gemini")) 
          .map((m: any) => ({
            Nome: m.name.replace("models/", ""), 
            Versão: m.version,
            Descrição: m.displayName
          }))
      );
    } else {
      console.log("Resposta inesperada:", data);
    }
  } catch (error) {
    console.error("Erro na requisição:", error);
  }
}

listModels();