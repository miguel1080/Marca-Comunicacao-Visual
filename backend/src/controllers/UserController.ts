import { Request, Response } from "express";
import { UserService } from "../services/UserService.js";

export class UserController {



  static async create(req: Request, res: Response) {
    try {
      const userData = req.body;

      const result = await UserService.createUser(userData);

      return res.status(201).json(result);
    } catch (error: unknown) {
      let errorMessage = "Ocorreu um erro inesperado.";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      return res.status(400).json({ message: errorMessage });
    }
  }





  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await UserService.authenticateUser(email, password);
      return res.status(200).json(result);
    } catch (error: unknown) {
      let errorMessage = "Erro no login.";
      if (error instanceof Error) errorMessage = error.message;
      return res.status(401).json({ message: errorMessage });
    }
  }





  static async resetPassword(req: Request, res: Response) {
      try {
        const { email, newPassword, confirmNewPassword } = req.body;
        const result = await UserService.resetPassword(email, newPassword, confirmNewPassword);
        return res.status(200).json(result);
      } catch (error: unknown) {
        let errorMessage = "Erro ao resetar senha.";
        if (error instanceof Error) errorMessage = error.message;
        return res.status(400).json({ message: errorMessage });
      }
    }





  static async getAll(req: Request, res: Response) {
      try {
        const users = await UserService.findAllUsers();
        return res.status(200).json(users);
      } catch (error: unknown) {
        let errorMessage = "Erro ao buscar.";
        if (error instanceof Error) errorMessage = error.message;
        return res.status(500).json({ message: errorMessage });
      }
    }




  
  static async deleteAll(req: Request, res: Response) {
      try {
        await UserService.deleteAllUsers();
        return res.status(200).json({ message: "Todos os usuários foram deletados." });
      } catch (error: unknown) {
        return res.status(500).json({ message: "Erro ao limpar banco." });
      }
    }
}
