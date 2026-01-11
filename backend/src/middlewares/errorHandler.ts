import { Request, Response, NextFunction } from "express";

export function errorHandler(
  error: Error, 
  req: Request, 
  res: Response, 
  next: NextFunction
) {
  console.error("🔥 Erro no Servidor:", error);
  
  
  return res.status(500).json({ 
    message: error.message || "Erro interno do servidor." 
  });
}