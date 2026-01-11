import validator from "validator";
import { ValidationResult } from "../interfaces/ValidationTypes.js";

export function validateEmail(rawEmail: string): ValidationResult {
  if (!rawEmail) {
    return { isValid: false, error: "O e-mail é obrigatório." };
  }

  let cleanEmail = rawEmail.trim();

  
  if (!validator.isEmail(cleanEmail)) {
    return {
      isValid: false,
      error:
        "Formato de e-mail inválido. Verifique se digitou corretamente (ex: nome@gmail.com).",
    };
  }

  cleanEmail = cleanEmail.toLowerCase();

  return {
    isValid: true,
    cleanEmail: cleanEmail,
    error: null,
  };
}