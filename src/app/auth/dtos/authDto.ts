export interface loginDTO {
  email: string;
  password: string;
}
export interface loginResponseDTO {
  user: {
    id: number;
    username: string;
    email: string;
  };
  accessToken: string;
}
export interface registerDTO {
  username: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export interface registerResponseDTO {
  id: number;
  username: string;
  email: string;
}
