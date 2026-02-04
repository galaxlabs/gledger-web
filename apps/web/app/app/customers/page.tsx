"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useProvider } from "@/core/provider/ProviderContext";
import { Customer } from "@/core/types/customer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Page() {
  const provider = useProvider();
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<Customer[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!provider) return;

    provider
      .list<Customer>("customer", { search, page: 1, pageSize: 50 })
      .then((r) => {
        setRows(r.items);
        setTotal(r.total);
      })
      .catch(console.error);
  }, [provider, search]);

  if (!provider) return null; // ProviderGate already handles loading

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Customers</h1>
          <div className="text-sm text-muted-foreground">
            Total: {total}
          </div>
        </div>

        <Button asChild>
          <Link href="/app/customers/new">New Customer</Link>
        </Button>
      </div>

      <div className="flex gap-2">
        <Input
          className="g-input max-w-md"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="border rounded-md overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Phone</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Taxable</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} className="border-t hover:bg-muted/30">
                <td className="p-3 font-medium">
                  <Link className="hover:underline" href={`/app/customers/${c.id}`}>
                    {c.name}
                  </Link>
                </td>
                <td className="p-3">{c.phone ?? "-"}</td>
                <td className="p-3">{c.email ?? "-"}</td>
                <td className="p-3">{c.isTaxable ? "Yes" : "No"}</td>
                <td className="p-3">{c.status ?? "active"}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="p-6 text-muted-foreground" colSpan={5}>
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
