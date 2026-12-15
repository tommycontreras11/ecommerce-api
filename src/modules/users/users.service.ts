import { hashData } from "../../common/utils/string.util.js";
import { ensureEmailIsAvailable } from "../../common/utils/user.util.js";
import AppDataSource from "../../config/database.js";
import { RoleEntity } from "../../database/entities/roles.entity.js";
import { UserEntity } from "../../database/entities/user.entity.js";
import { ConflictException } from "../../exceptions/conflict.exception.js";
import { NotFoundException } from "../../exceptions/not-found.exception.js";
import { userFormatted, usersFormatted } from "../../mappers/user.mapper.js";
import { roleRepository } from "../roles/roles.repository.js";
import { userRolesRepository } from "../user-role/user-roles.repository.js";
import { userRepository } from "./users.repository.js";
import { ICreateUser, IUser } from "./users.types.js";
import { CreateUser, UpdateUser } from "./users.validation.js";

export const createUserWithRole = async (
  payload: ICreateUser,
  role: RoleEntity,
): Promise<UserEntity> => {
  const hashedPassword = await hashData(payload.password);

  return await AppDataSource.manager.transaction(
    async (transactionalManager) => {
      const user = await userRepository.save(
        {
          ...payload,
          password: hashedPassword,
          role_uuid: role.uuid,
        },
        transactionalManager,
      );

      await userRolesRepository.save(
        {
          user,
          role: role,
        },
        transactionalManager,
      );

      return user;
    },
  );
};

export const userService = {
  async getAll(): Promise<IUser[]> {
    return usersFormatted(await userRepository.findAll());
  },
  async getByUuid(uuid: string): Promise<IUser> {
    const user = await userRepository.findOneByUuid(uuid);

    if (!user) throw new NotFoundException("User not found");

    return userFormatted(user);
  },
  async create(payload: CreateUser): Promise<IUser> {
    await ensureEmailIsAvailable(payload.email);

    const foundRole = await roleRepository.findOneByUuid(payload.role_uuid);

    if (!foundRole) throw new NotFoundException("Role not found");

    const userCreated = await createUserWithRole(payload, foundRole);

    return userFormatted(userCreated);
  },
  async update(uuid: string, payload: UpdateUser) {
    const user = await userRepository.findOneByUuid(uuid);

    if (!user) throw new NotFoundException("User not found");

    if (payload.email) {
      const foundUserByEmail = await userRepository.findOneByEmail(
        payload.email,
      );

      if (foundUserByEmail && user.uuid != foundUserByEmail.uuid)
        throw new ConflictException("Please, select other email");
    }

    const userUpdated = await userRepository.modify(user, {
      ...payload,
      password: payload.password && (await hashData(payload.password)),
    });

    return userFormatted(userUpdated);
  },
  async delete(uuid: string) {
    const user = await userRepository.findOneByUuid(uuid);

    if (!user) throw new NotFoundException("User not found");

    await userRepository.remove(uuid);

    return {
      message: "User deleted successfully",
    };
  },
};
