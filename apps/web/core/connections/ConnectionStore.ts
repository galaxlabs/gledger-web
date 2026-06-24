import { Connection } from "./ConnectionTypes";

const KEY = "gledger.connections";
const ACTIVE_KEY = "gledger.activeConnectionId";

function readAll(): Connection[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Connection[]) : [];
}

function writeAll(items: Connection[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export const ConnectionStore = {
  ensureDefault() {
    const all = readAll();
    if (all.length > 0) return;

    const def: Connection = {
      id: "default-gledger",
      name: "Gledger (Default)",
      providerType: "gledger",
      baseUrl: "http://localhost:5001", // Mock backend
      auth: { type: "none" },
    };

    writeAll([def]);
    localStorage.setItem(ACTIVE_KEY, def.id);
  },

  getAll(): Connection[] {
    return readAll();
  },

  getActiveId(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ACTIVE_KEY);
  },

  setActive(id: string) {
    localStorage.setItem(ACTIVE_KEY, id);
  },

  getActive(): Connection | null {
    const all = readAll();
    const id = this.getActiveId();
    return all.find((x) => x.id === id) ?? null;
  },
};
