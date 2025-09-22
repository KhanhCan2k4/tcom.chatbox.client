import { Role } from "./role";
import { Token } from "./token";

export interface User {
  id: string;
  email: string;
  fullname: string;
  status: number;
  role?: Role;
}

export type UserDTO = {
  sub: string;
  email: string;
  fullname: string;
  role: string;
  iat: number;
  exp: number;
};

export type LoginDTO = {
  email: string;
  password: string;
};

export type LoginResponseDTO = {
  user: UserDTO;
  tokens: Token;
};
