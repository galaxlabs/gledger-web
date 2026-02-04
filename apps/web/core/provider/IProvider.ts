export type EntityName =
  | "customer"
  | "invoice"
  | "supplier"
  | "item";

export type ListQuery = {
  search?: string;
  page?: number;
  pageSize?: number;
  filters?: Record<string, any>;
};

export type ListResult<T> = {
  items: T[];
  total: number;
};

export interface IProvider {
  key: string;          // "gledger"
  label: string;        // "Gledger"
  testConnection(): Promise<{ ok: boolean; message?: string }>;

  list<T>(entity: EntityName, query?: ListQuery): Promise<ListResult<T>>;
  get<T>(entity: EntityName, id: string): Promise<T>;
  save<T>(entity: EntityName, payload: any): Promise<T>;
}
