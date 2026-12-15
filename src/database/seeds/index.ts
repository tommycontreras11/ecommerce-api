import AppDataSource from "../../config/database.js";
import { permissionSeeder } from "./permission.seed.js";
import { rolePermissionSeeder } from "./role-permission.seed.js";
import { roleSeeder } from "./role.seed.js";

export const seed = async () => {
  await AppDataSource.initialize();

  await roleSeeder(AppDataSource);
  await permissionSeeder(AppDataSource);
  await rolePermissionSeeder();

  console.log(`✅ Seeding completed successfully`);
};

seed();
