import bcrypt from 'bcryptjs';

export function validatePassword(password, confirmPassword) {
    if (!password) {
        return { isValid: false, error: "A senha é obrigatória." };
    }

    if (password !== confirmPassword) {
        return { isValid: false, error: "As senhas não coincidem!" };
    }

    if (password.length < 8) {
        return { isValid: false, error: "A senha deve ter no mínimo 8 caracteres." };
    }

    if (password.length > 40) {
        return { isValid: false, error: "A senha é muito longa (máximo 40 caracteres)." };
    }

    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#-])/;

    if (!strongPasswordRegex.test(password)) {
        return {
            isValid: false,
            error: "A senha deve conter: Letra Maiúscula, Minúscula, Número e Símbolo (@$!%*?&_#-)."
        };
    }

    return { isValid: true, error: null };
}

export async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
}

export async function checkPassword(passwordInput, dbHash) {
    return await bcrypt.compare(passwordInput, dbHash);
}