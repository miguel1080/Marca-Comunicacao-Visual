import { Request, Response } from "express";
import { IAService } from "../services/IAService.js"; // Verifique se o caminho está correto

export class IAController {
  static async textPrompt(req: Request, res: Response) {
    try {
      const { prompt } = req.body;

      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({
          message: "O campo 'prompt' é obrigatório e deve ser um texto.",
        });
      }

      const respostaIA = await IAService.generateText(prompt);

      return res.status(200).json({
        success: true,
        data: respostaIA,
      });
    } catch (error: unknown) {
      let errorMessage = "Erro ao processar o prompt.";
      if (error instanceof Error) errorMessage = error.message;

      return res.status(500).json({
        success: false,
        message: errorMessage,
      });
    }
  }
}
