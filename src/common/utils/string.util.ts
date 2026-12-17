import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const hashData = async (password: string) =>
  await bcrypt.hash(password, SALT_ROUNDS);

export const compareData = async (
  password: string,
  passwordEncrypted: string,
) => await bcrypt.compare(password, passwordEncrypted);

export const toSlug = (data: string): string => {
    return data
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}