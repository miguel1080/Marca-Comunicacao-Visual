import { ValidationResult } from "../interfaces/ValidationTypes.js";

export function ValidateName(rawName: string): ValidationResult {
  if (!rawName) {
    return { isValid: false, error: "O nome é obrigatório." };
  }

  // Remove espaços extras e converte para string caso venha algo estranho
  let cleanName = rawName.trim().replace(/\s+/g, " ");
  
  // Regex: Apenas letras e caracteres comuns em nomes
  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

  if (!nameRegex.test(cleanName)) {
    return {
      isValid: false,
      error: "O nome não pode conter números ou símbolos especiais.",
    };
  }

  if (cleanName.length < 3) {
    return {
      isValid: false,
      error: "O nome deve ter no mínimo 3 letras.",
    };
  }

  if (!cleanName.includes(" ")) {
    return {
      isValid: false,
      error: "Por favor, digite seu nome completo (Nome e Sobrenome).",
    };
  }

  // Lógica de Capitalização (Primeira letra maiúscula)
  const preposicoes = ["da", "de", "do", "dos", "das", "e"];

  cleanName = cleanName
    .toLowerCase()
    .split(" ")
    .map((palavra, index) => {
      if (index === 0 || !preposicoes.includes(palavra)) {
        return palavra.charAt(0).toUpperCase() + palavra.slice(1);
      }
      return palavra;
    })
    .join(" ");

  return {
    isValid: true,
    cleanName: cleanName, // Note que usamos a chave específica definida na Interface
    error: null,
  };
}