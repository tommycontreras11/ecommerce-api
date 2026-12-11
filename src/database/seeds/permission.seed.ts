import { DataSource } from "typeorm";
import { PermissionEntity } from "./../entities/permission.entity.js";
import { permissionsData } from "./data/permissions.data.js";

export const permissionSeeder = async (dataSource: DataSource) => {
  try {
    const permissionEntity = dataSource.getRepository(PermissionEntity);

    await Promise.all(
      permissionsData.map(async (data) => {
        const exists = await permissionEntity.findOneBy({ name: data.name });

        if (exists) return;

        const permission = permissionEntity.create({
          name: data.name,
          ...(data.description && { description: data.description }),
          action: data.action,
          resource: data.resource,
        });

        await permission.save();
      }),
    );
  } catch (error) {
    console.error(
      `Something went wrong while trying to save the roles on PermissionSeeder: `,
      error,
    );
  }
};
