export function ValidateName(rawName) {
    if (!rawName) {
        return { isValid: false, cleanName: null, error: "O nome é obrigatório." };
    }

    let cleanName = rawName.trim().replace(/\s+/g, ' ');
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

    if (!nameRegex.test(cleanName)) {
        return {
            isValid: false,
            cleanName: null,
            error: "O nome não pode conter números ou símbolos especiais."
        };
    }

    if (cleanName.length < 3) {
        return {
            isValid: false,
            cleanName: null,
            error: "O nome deve ter no mínimo 3 letras."
        };
    }

    if (!cleanName.includes(' ')) {
        return {
            isValid: false,
            cleanName: null,
            error: "Por favor, digite seu nome completo (Nome e Sobrenome)."
        };
    }

    const preposicoes = ['da', 'de', 'do', 'dos', 'das', 'e'];

    cleanName = cleanName.toLowerCase().split(' ').map((palavra, index) => {
        if (index === 0 || !preposicoes.includes(palavra)) {
            return palavra.charAt(0).toUpperCase() + palavra.slice(1);
        }
        return palavra;
    }).join(' ');

    return {
        isValid: true,
        cleanName: cleanName,
        error: null
    };
}