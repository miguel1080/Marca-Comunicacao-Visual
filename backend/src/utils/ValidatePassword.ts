import bcrypt from "bcryptjs";
import { ValidationResult } from "../interfaces/ValidationTypes.js";

// Validação apenas das regras (tamanho, caracteres)
export function validatePassword(password: string, confirmPassword?: string): ValidationResult {
  if (!password) {
    return { isValid: false, error: "A senha é obrigatória." };
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    return { isValid: false, error: "As senhas não coincidem!" };
  }

  if (password.length < 8) {
    return {
      isValid: false,
      error: "A senha deve ter no mínimo 8 caracteres.",
    };
  }

  if (password.length > 40) {
    return {
      isValid: false,
      error: "A senha é muito longa (máximo 40 caracteres).",
    };
  }

  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#-])/;

  if (!strongPasswordRegex.test(password)) {
    return {
      isValid: false,
      error:
        "A senha deve conter: Letra Maiúscula, Minúscula, Número e Símbolo (@$!%*?&_#-).",
    };
  }

  return { isValid: true, error: null };
}

// Funções Utilitárias de Criptografia (Async)

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

export async function checkPassword(passwordInput: string, dbHash: string): Promise<boolean> {
  return await bcrypt.compare(passwordInput, dbHash);
}