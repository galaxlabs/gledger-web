export type ProviderType =
  | "gledger"
  | "erpnext"
  | "tryton"
  | "idempiere"
  | "adempiere";

export type Connection = {
  id: string;
  name: string;
  providerType: ProviderType;
  baseUrl: string;
  auth?: { type: "none" | "token"; token?: string };
};
