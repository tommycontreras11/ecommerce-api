import { ICreateRole } from "./../../../modules/roles/roles.types.js";

export const rolesData: ICreateRole[] = [
  {
    name: "admin",
    description: "Full administrative access to the platform",
  },
  {
    name: "customer",
    description: "Regular registered customer",
  },
];
