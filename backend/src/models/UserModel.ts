import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../database/connection.js";


import { User } from "../interfaces/User.js"; 
import { CreateUserDTO } from "../dto/UserDTO.js";

export class UserModel {

  
  static async create(user: CreateUserDTO) {
    const query = `
      INSERT INTO users (name, email, password, cpf, phone, birth_date)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    const [result] = await db.query<ResultSetHeader>(query, [
      user.name,
      user.email,
      user.password,
      user.cpf,
      user.phone,
      user.birth_date,
    ]);

    return result;
  } 

  
  static async findByEmail(email: string): Promise<User | null> {
    const query = `SELECT * FROM users WHERE email = ?`;

   
    const [rows] = await db.query<RowDataPacket[]>(query, [email]);

    
    return (rows[0] as User) || null;
  }

  // 3. Atualizar Senha
  static async updatePassword(email: string, newPasswordHash: string) {
    const query = `UPDATE users SET password = ? WHERE email = ?`;

    const [result] = await db.query<ResultSetHeader>(query, [newPasswordHash, email]);
    return result;
  }

  // 4. Listar Todos
  static async findAll(): Promise<User[]> {
    const query = `SELECT id, name, password, email, cpf, phone, birth_date, is_active, created_at, updated_at FROM users`;
    
    const [rows] = await db.query<RowDataPacket[]>(query);
    return rows as User[];
  }

  // 5. Deletar Tudo (Cuidado!)
  static async deleteAll() {
    const query = `DELETE FROM users`;
    const [result] = await db.query<ResultSetHeader>(query);
    return result;
  }
}