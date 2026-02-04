"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const groups = [
  {
    title: "Accounting",
    items: [
      { label: "Dashboard", href: "/app" },
      { label: "Chart of Accounts", href: "/app/accounts" },
      { label: "Journal Entries", href: "/app/journal" },
      { label: "Reports", href: "/app/reports" },
    ],
  },
  {
    title: "Sales",
    items: [
      { label: "Customers", href: "/app/customers" },
      { label: "Invoices", href: "/app/sales/invoices" },
      { label: "Payments", href: "/app/sales/payments" },
    ],
  },
  {
    title: "Purchases",
    items: [
      { label: "Suppliers", href: "/app/suppliers" },
      { label: "Bills", href: "/app/purchases/bills" },
      { label: "Payments", href: "/app/purchases/payments" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-12 h-[calc(100vh-3rem)] w-64 border-r bg-background hidden md:block">
      <div className="p-3 text-xs font-semibold text-muted-foreground">
        MENU
      </div>
      <nav className="px-2 pb-4">
        {groups.map((g) => (
          <div key={g.title} className="mb-4">
            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">
              {g.title}
            </div>
            <div className="space-y-1">
              {g.items.map((it) => {
                const active = pathname === it.href;
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm",
                      active
                        ? "bg-muted font-medium"
                        : "hover:bg-muted/70"
                    )}
                  >
                    {it.label}
                  </Link>
                );
              })}
            </div>
            <Separator className="my-3" />
          </div>
        ))}
      </nav>
    </aside>
  );
}
