export type Customer = {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  taxId?: string;
  isTaxable?: boolean;
  status?: "active" | "disabled";
};
