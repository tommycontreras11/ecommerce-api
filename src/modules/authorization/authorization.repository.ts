import AppDataSource from "../../config/database.js";
import { UserRoleEntity } from "../../database/entities/user-role.entity.js";

const entity = AppDataSource.getRepository(UserRoleEntity);

export const authorizationRepository = {
  findPermissionsByUserUuid(
    userUuid: string,
  ): Promise<{ resource: string; action: string }[]> {
    return entity
      .createQueryBuilder("userRole")
      .innerJoin("userRole.user", "user")
      .innerJoin("userRole.role", "role")
      .innerJoin("role.role_permissions", "rolePermission")
      .innerJoin("rolePermission.permission", "permission")
      .select("permission.action", "action")
      .addSelect("permission.resource", "resource")
      .distinct(true)
      .where("user.uuid = :userUuid", { userUuid })
      .getRawMany<{ resource: string; action: string }>();
  },
};
