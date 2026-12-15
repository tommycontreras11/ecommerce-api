import { ConflictException } from "../../exceptions/conflict.exception.js";
import { userRepository } from "../../modules/users/users.repository.js";

export const ensureEmailIsAvailable = async (email: string) => {
  const foundUser = await userRepository.findOneByEmail(email);

  if (foundUser)
    throw new ConflictException("Please, select other email");
};