// O que chega na rota POST /cadastro
export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string; // Usado apenas na validação, não vai pro banco
  cpf: string;
  phone: string;
  birth_date: string;
}

// O que chega na rota POST /login
export interface LoginDTO {
  email: string;
  password: string;
}

// O que o Service devolve após um Login com sucesso
export interface LoginResponseDTO {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

// O que chega na rota POST /reset-senha
export interface ResetPasswordDTO {
  email: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface RegisterUserRequest {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  cpf?: string;
  phone?: string;
  birth_date?: string;
}