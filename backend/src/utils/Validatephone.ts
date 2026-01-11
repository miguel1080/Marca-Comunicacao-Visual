import { parsePhoneNumber } from "libphonenumber-js";
import { ValidationResult } from "../interfaces/ValidationTypes.js";

export function validatePhone(rawPhone: string): ValidationResult {
  if (!rawPhone) {
    return { isValid: false, error: "O telefone é obrigatório." };
  }

  try {
    const phoneNumber = parsePhoneNumber(rawPhone, "BR");

    if (!phoneNumber || !phoneNumber.isValid()) {
      return {
        isValid: false,
        error: "Número de telefone inválido. Verifique o DDD e o número.",
      };
    }

    // Formata para o padrão internacional (+55 11 99999-9999) ou nacional
    const formattedPhone = phoneNumber.formatInternational();

    return {
      isValid: true,
      cleanPhone: formattedPhone,
      error: null,
    };
  } catch (error) {
    return { isValid: false, error: "Formato de telefone inválido." };
  }
}