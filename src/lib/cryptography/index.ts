import * as bcrypt from "bcrypt";

export const hash = async (input: string, salt: string): Promise<string> => {
  return await bcrypt.hash(input, salt);
};

export const generateSalt = async (length: number): Promise<string> => {
  return await bcrypt.genSalt(length);
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};
