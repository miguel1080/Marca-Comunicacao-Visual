import { ValidationResult } from "../interfaces/ValidationTypes.js";

export function validateCPF(rawCPF: string): ValidationResult {
  if (!rawCPF) {
    return { isValid: false, error: "O CPF é obrigatório." };
  }

  // Remove tudo que não é dígito
  const cleanCPF = rawCPF.replace(/\D/g, "");

  if (cleanCPF.length !== 11) {
    return { isValid: false, error: "O CPF deve conter 11 dígitos." };
  }

  // Verifica se todos os dígitos são iguais (ex: 111.111.111-11)
  if (/^(\d)\1+$/.test(cleanCPF)) {
    return { isValid: false, error: "CPF inválido." };
  }

  if (!isValidCheckDigits(cleanCPF)) {
    return {
      isValid: false,
      error: "CPF inválido. Verifique os números digitados.",
    };
  }

  // Formata para o padrão XXX.XXX.XXX-XX
  const formattedCPF = cleanCPF.replace(
    /(\d{3})(\d{3})(\d{3})(\d{2})/,
    "$1.$2.$3-$4"
  );

  return {
    isValid: true,
    cleanCPF: formattedCPF,
    error: null,
  };
}

// Função auxiliar privada (não precisa exportar)
function isValidCheckDigits(cpf: string): boolean {
  let sum = 0;
  let remainder: number;

  for (let i = 1; i <= 9; i++) {
    sum = sum + parseInt(cpf.substring(i - 1, i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.substring(9, 10))) return false;

  sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum = sum + parseInt(cpf.substring(i - 1, i)) * (12 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.substring(10, 11))) return false;

  return true;
}