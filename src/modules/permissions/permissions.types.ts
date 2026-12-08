export interface IPermission {
  uuid: string;
  name: string;
  description: string | null;
  resource: string;
  action: string;
}

export interface ICreatePermission {
  name: string;
  description: string | null;
  resource: string;
  action: string;
}
