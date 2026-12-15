import { PermissionEntity } from "../entities/permission.entity.js";
import { RolePermissionEntity } from "../entities/role-permission.entity.js";
import { RoleEntity } from "./../entities/roles.entity.js";
import AppDataSource from "./../../config/database.js";

const customerPermissions = [
  // Profile
  { action: "read", resource: "profile" },
  { action: "update", resource: "profile" },

  // Categories
  { action: "read", resource: "category" },

  // Products
  { action: "read", resource: "product" },

  // Cart
  { action: "read", resource: "cart" },
  { action: "create", resource: "cart" },
  { action: "update", resource: "cart" },
  { action: "delete", resource: "cart" },

  // Orders
  { action: "read", resource: "order" },
  { action: "create", resource: "order" },
  { action: "cancel", resource: "order" },
];

export const rolePermissionSeeder = async () => {
  await AppDataSource.manager.transaction(async (transactionalManager) => {
    const admin = await transactionalManager.findOneByOrFail(RoleEntity, {
      name: "admin",
    });

    const customer = await transactionalManager.findOneByOrFail(RoleEntity, {
      name: "customer",
    });

    const permissions = await transactionalManager.find(PermissionEntity);

    const adminPermissions = permissions.map((permission) => ({
      role: admin,
      permission,
    }));

    const customerPermissionEntities = permissions.filter((permission) =>
      customerPermissions.some(
        (item) =>
          item.action === permission.action &&
          item.resource === permission.resource,
      ),
    );

    const customerAssignments = customerPermissionEntities.map(
      (permission) => ({
        role: customer,
        permission,
      }),
    );

    const assignments = [...adminPermissions, ...customerAssignments];

    for (const assignment of assignments) {
      const existing = await transactionalManager.findOne(
        RolePermissionEntity,
        {
          where: {
            role: { id: assignment.role.id },
            permission: { id: assignment.permission.id },
          },
        },
      );

      if (!existing) await transactionalManager.save(RolePermissionEntity, assignment);
    }
  });
};
