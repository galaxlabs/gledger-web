"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProvider } from "@/core/provider/ProviderContext";
import DynamicForm from "@/core/forms/DynamicForm";
import { CustomerSchema } from "@/core/schemas/customer.schema";
import { Button } from "@/components/ui/button";

export default function Page() {
  const provider = useProvider();
  const router = useRouter();

  const [doc, setDoc] = useState<any>({
    name: "",
    phone: "",
    email: "",
    isTaxable: false,
    taxId: "",
    status: "active",
  });

  if (!provider) return null;

  async function onSave() {
    if (!doc.name?.trim()) return alert("Name is required");
    if (doc.isTaxable && !doc.taxId?.trim()) return alert("Tax ID is required");

    const saved = await provider.save<any>("customer", doc);
    router.push(`/app/customers/${saved.id}`);
  }

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">New Customer</h1>
          <p className="text-sm text-muted-foreground">
            Schema-driven form (depends_on / required_if).
          </p>
        </div>
      </div>

      <DynamicForm schema={CustomerSchema} value={doc} onChange={setDoc} />

      <div className="flex gap-2">
        <Button onClick={onSave}>Save</Button>
        <Button variant="outline" onClick={() => router.push("/app/customers")}>
          Back
        </Button>
      </div>
    </div>
  );
}
