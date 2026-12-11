import { ICreatePermission } from "./../../../modules/permissions/permissions.types.js";

export const permissionsData: ICreatePermission[] = [
  {
    name: "Read users",
    description: "Allows viewing registered users",
    action: "read",
    resource: "user",
  },
  {
    name: "Update users",
    description: "Allows updating user information",
    action: "update",
    resource: "user",
  },
  {
    name: "Delete users",
    description: "Allows deleting users",
    action: "delete",
    resource: "user",
  },

  // Roles
  {
    name: "Read roles",
    description: "Allows viewing roles",
    action: "read",
    resource: "role",
  },
  {
    name: "Create roles",
    description: "Allows creating roles",
    action: "create",
    resource: "role",
  },
  {
    name: "Update roles",
    description: "Allows updating roles",
    action: "update",
    resource: "role",
  },
  {
    name: "Delete roles",
    description: "Allows deleting roles",
    action: "delete",
    resource: "role",
  },

  // Permissions
  {
    name: "Read permissions",
    description: "Allows viewing permissions",
    action: "read",
    resource: "permission",
  },
  {
    name: "Create permissions",
    description: "Allows creating permissions",
    action: "create",
    resource: "permission",
  },
  {
    name: "Update permissions",
    description: "Allows updating permissions",
    action: "update",
    resource: "permission",
  },
  {
    name: "Delete permissions",
    description: "Allows deleting permissions",
    action: "delete",
    resource: "permission",
  },

  // Profile
  {
    name: "Read own profile",
    description: "Allows viewing own profile",
    action: "read",
    resource: "profile",
  },
  {
    name: "Update own profile",
    description: "Allows updating own profile",
    action: "update",
    resource: "profile",
  },

  // Categories
  {
    name: "Read categories",
    description: "Allows viewing categories",
    action: "read",
    resource: "category",
  },
  {
    name: "Create categories",
    description: "Allows creating categories",
    action: "create",
    resource: "category",
  },
  {
    name: "Update categories",
    description: "Allows updating categories",
    action: "update",
    resource: "category",
  },
  {
    name: "Delete categories",
    description: "Allows deleting categories",
    action: "delete",
    resource: "category",
  },

  // Products
  {
    name: "Read products",
    description: "Allows viewing products",
    action: "read",
    resource: "product",
  },
  {
    name: "Create products",
    description: "Allows creating products",
    action: "create",
    resource: "product",
  },
  {
    name: "Update products",
    description: "Allows updating products",
    action: "update",
    resource: "product",
  },
  {
    name: "Delete products",
    description: "Allows deleting products",
    action: "delete",
    resource: "product",
  },

  // Cart
  {
    name: "Read cart",
    description: "Allows viewing own cart",
    action: "read",
    resource: "cart",
  },
  {
    name: "Add cart items",
    description: "Allows adding items to own cart",
    action: "create",
    resource: "cart",
  },
  {
    name: "Update cart items",
    description: "Allows updating own cart items",
    action: "update",
    resource: "cart",
  },
  {
    name: "Remove cart items",
    description: "Allows removing items from own cart",
    action: "delete",
    resource: "cart",
  },

  // Orders
  {
    name: "Read orders",
    description: "Allows viewing orders",
    action: "read",
    resource: "order",
  },
  {
    name: "Create orders",
    description: "Allows placing orders",
    action: "create",
    resource: "order",
  },
  {
    name: "Update orders",
    description: "Allows updating order status",
    action: "update",
    resource: "order",
  },
  {
    name: "Cancel orders",
    description: "Allows canceling orders",
    action: "cancel",
    resource: "order",
  },

  // Inventory
  {
    name: "Read inventory",
    description: "Allows viewing product inventory",
    action: "read",
    resource: "inventory",
  },
  {
    name: "Update inventory",
    description: "Allows updating product inventory",
    action: "update",
    resource: "inventory",
  },
];
