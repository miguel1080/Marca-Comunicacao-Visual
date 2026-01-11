// Interface do erro do MySQL (mysql2)
export interface DatabaseError extends Error {
  code: string;       // Ex: 'ER_DUP_ENTRY' (Agora obrigatório para ser considerado DB Error)
  errno?: number;     // Ex: 1062
  sqlMessage?: string;
  sqlState?: string;
}

// --- TYPE GUARD (A Mágica Profissional) ---
// Essa função diz ao TypeScript: "Se retornar true, a variável 'error' É um DatabaseError"
export function isDatabaseError(error: unknown): error is DatabaseError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error && // Verifica se tem a propriedade 'code'
    'sqlMessage' in error // Verifica se tem a mensagem SQL
  );
}