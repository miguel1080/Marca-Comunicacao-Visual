// Define o formato exato da linha da tabela 'users' no banco de dados
export interface User {
  id: number;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  password?: string; // Opcional porque às vezes não queremos trafegar a senha
  birth_date: string | Date; // O driver do MySQL pode retornar string ou Date
  is_active: boolean; // 0 ou 1 no banco vira boolean
  created_at?: Date;
  updated_at?: Date;
}