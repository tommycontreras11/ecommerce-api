import { NotFoundException } from "../../exceptions/not-found.exception.js";
import { userRepository } from "../users/users.repository.js";
import { authorizationRepository } from "./authorization.repository.js";

export const authorizationService = {
  async hasPermission(user_uuid: string, action: string, resource: string): Promise<boolean> {
    const user = await userRepository.findOneByUuid(user_uuid);

    if (!user) throw new NotFoundException("User not found");

    const permissions =
      await authorizationRepository.findPermissionsByUserUuid(user_uuid);

    return permissions.some(
      (permission) =>
        permission.action === action && permission.resource === resource,
    );
  },
};
