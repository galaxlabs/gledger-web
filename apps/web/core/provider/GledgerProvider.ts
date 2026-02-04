import { IProvider, EntityName, ListQuery, ListResult } from "./IProvider";
import { Connection } from "../connections/ConnectionTypes";

type AnyEntity = Record<string, any>;
const mockDb: Record<string, AnyEntity[]> = {
  customer: [
    { id: "Cust1", name: "Customer One", email: "customer1@example.com" },
    { id: "Cust2", name: "Customer Two", email: "customer2@example.com" },
    { id: "Cust3", name: "Customer Three", email: "customer3@example.com" },
    ],
};

export class GledgerProvider implements IProvider {
  key = "gledger";
  label = "Gledger";

  constructor(private conn: Connection) {}

  private url(path: string) {
    return `${this.conn.baseUrl}${path}`;
  }

  async testConnection() {
    try {
      const r = await fetch(this.url("/health"));
      return r.ok ? { ok: true } : { ok: false, message: "Server not healthy" };
    } catch (e: any) {
      return { ok: false, message: e?.message ?? "Connection failed" };
    }
  }

  async list<T>(entity: EntityName, query?: ListQuery): Promise<ListResult<T>> {
  // MOCK mode (for now)
  const items = (mockDb[entity] ?? []) as T[];

  const search = (query?.search ?? "").toLowerCase();
  const filtered = search
    ? (items as any[]).filter((x) =>
        String(x.name ?? "").toLowerCase().includes(search)
      )
    : (items as any[]);

  const page = query?.page ?? 1;
  const pageSize = query?.pageSize ?? 20;
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize) as T[],
    total: filtered.length,
  };
}

async get<T>(entity: EntityName, id: string): Promise<T> {
  const items = (mockDb[entity] ?? []) as any[];
  const found = items.find((x) => x.id === id);
  if (!found) throw new Error(`${entity} not found: ${id}`);
  return found as T;
}

async save<T>(entity: EntityName, payload: any): Promise<T> {
  const items = (mockDb[entity] ?? []) as any[];

  // create if no id
  if (!payload.id) {
    const newId = `${entity.toUpperCase()}-${String(items.length + 1).padStart(4, "0")}`;
    const created = { ...payload, id: newId };
    items.unshift(created);
    mockDb[entity] = items;
    return created as T;
  }

  // update
  const idx = items.findIndex((x) => x.id === payload.id);
  if (idx === -1) throw new Error(`${entity} not found: ${payload.id}`);

  items[idx] = { ...items[idx], ...payload };
  mockDb[entity] = items;
  return items[idx] as T;
}


  async get<T>(entity: EntityName, id: string): Promise<T> {
    const r = await fetch(this.url(`/api/${entity}/${id}`));
    if (!r.ok) throw new Error(`Get failed: ${entity}`);
    return (await r.json()) as T;
  }

  async save<T>(entity: EntityName, payload: any): Promise<T> {
    const r = await fetch(this.url(`/api/${entity}`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) throw new Error(`Save failed: ${entity}`);
    return (await r.json()) as T;
  }
}
