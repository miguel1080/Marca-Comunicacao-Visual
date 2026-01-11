import { CreateUserDTO, RegisterUserRequest } from "../dto/UserDTO.js";
import { UserModel } from "../models/UserModel.js";
import {
  validatePassword,
  hashPassword,
  checkPassword,
} from "../utils/ValidatePassword.js";
import { ValidateName } from "../utils/ValidateName.js";
import { validateBirthDate } from "../utils/ValidateBirthDate.js";
import { validatePhone } from "../utils/Validatephone.js";
import { validateCPF } from "../utils/ValidateCPF.js";
import { validateEmail } from "../utils/ValidateEmail.js";
import { isDatabaseError } from "../interfaces/DatabaseTypes.js"; 

export class UserService {
  static async createUser(userData: RegisterUserRequest) {

    const nameValidation = ValidateName(userData.name || "");
    if (!nameValidation.isValid) throw new Error(nameValidation.error!);

    const passwordValidation = validatePassword(userData.password || "", userData.confirmPassword || "");
    if (!passwordValidation.isValid) throw new Error(passwordValidation.error!);

    const dateValidation = validateBirthDate(userData.birth_date || "");
    if (!dateValidation.isValid) throw new Error(dateValidation.error!);

    const phoneValidation = validatePhone(userData.phone || "");
    if (!phoneValidation.isValid) throw new Error(phoneValidation.error!);

    const cpfValidation = validateCPF(userData.cpf || "");
    if (!cpfValidation.isValid) throw new Error(cpfValidation.error!);

    const emailValidation = validateEmail(userData.email || "");
    if (!emailValidation.isValid) throw new Error(emailValidation.error!);

    const passwordHash = await hashPassword(userData.password || "");

    const cleanData: CreateUserDTO = {
      name: nameValidation.cleanName!,
      email: emailValidation.cleanEmail!,
      cpf: cpfValidation.cleanCPF!,
      phone: phoneValidation.cleanPhone!,
      birth_date: dateValidation.cleanDate!,
      password: passwordHash,
    };

    try {
      const result = await UserModel.create(cleanData);
      return {
        message: "Usuário cadastrado com sucesso!",
        userId: result.insertId,
      };
    } catch (error: unknown) {
      if (isDatabaseError(error)) {

        if (error.code === "ER_DUP_ENTRY" || error.errno === 1062) {
          if (error.sqlMessage?.includes("email")) {
            throw new Error("Este e-mail já está cadastrado.");
          }
          if (error.sqlMessage?.includes("cpf")) {
            throw new Error("Este CPF já está cadastrado.");
          }

          throw new Error("E-mail ou CPF já existentes no sistema.");
        }
      }

      throw error;
    }
  }

  static async authenticateUser(email: string, password?: string) {
    if (!email || !password) {
      throw new Error("Preencha email e senha para entrar.");
    }

    const user = await UserModel.findByEmail(email);

    if (!user) {
      throw new Error("Email ou senha incorretos.");
    }

    const isMatch = await checkPassword(password, user.password || "");
    if (!isMatch) {
      throw new Error("Email ou senha incorretos.");
    }

    return {
      message: `Bem-vindo de volta, ${user.name}!`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  static async resetPassword(
    email: string,
    newPass: string,
    confirmPass: string
  ) {
    const passValidation = validatePassword(newPass, confirmPass);
    if (!passValidation.isValid) {
      throw new Error(passValidation.error!);
    }

    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error("Usuário não encontrado.");
    }

    const newHash = await hashPassword(newPass);

    await UserModel.updatePassword(email, newHash);

    return { message: "Senha alterada com sucesso! Tente logar agora." };
  }

  static async findAllUsers() {
    return await UserModel.findAll();
  }

  static async deleteAllUsers() {
    return await UserModel.deleteAll();
  }
}
