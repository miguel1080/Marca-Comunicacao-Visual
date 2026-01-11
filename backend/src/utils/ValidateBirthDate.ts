import { ValidationResult } from "../interfaces/ValidationTypes.js";

export function validateBirthDate(dateString: string): ValidationResult {
  if (!dateString) {
    return { isValid: false, error: "A data de nascimento é obrigatória." };
  }

  let isoDate = dateString;

  if (dateString.includes("/")) {
    const parts = dateString.split("/");
    if (parts.length === 3) {
      isoDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }

  const [y, m, d] = isoDate.split("-").map(Number);
  const dateObject = new Date(y, m - 1, d);

  if (
    dateObject.getFullYear() !== y ||
    dateObject.getMonth() + 1 !== m ||
    dateObject.getDate() !== d
  ) {
    return { isValid: false, error: "Data inexistente (verifique dia e mês)." };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (dateObject > today) {
    return {
      isValid: false,
      error: "A data de nascimento não pode estar no futuro.",
    };
  }

  let age = today.getFullYear() - dateObject.getFullYear();
  const monthDiff = today.getMonth() - dateObject.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < dateObject.getDate())
  ) {
    age--;
  }

  const MIN_AGE = 12;
  const MAX_AGE = 100;

  if (age < MIN_AGE) {
    return {
      isValid: false,
      error: `É necessário ter no mínimo ${MIN_AGE} anos para se cadastrar.`,
    };
  }

  if (age > MAX_AGE) {
    return {
      isValid: false,
      error: "Data de nascimento inválida (ano muito antigo).",
    };
  }

  return {
    isValid: true,
    cleanDate: isoDate,
    error: null,
  };
}
