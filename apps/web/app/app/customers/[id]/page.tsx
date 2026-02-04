"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProvider } from "@/core/provider/ProviderContext";
import DynamicForm from "@/core/forms/DynamicForm";
import { CustomerSchema } from "@/core/schemas/customer.schema";
import { Button } from "@/components/ui/button";

export default function Page() {
  const provider = useProvider();
  const router = useRouter();
  const params = useParams();
  const id = String(params.id);

  const [loading, setLoading] = useState(true);
  const [doc, setDoc] = useState<any>(null);

  useEffect(() => {
    if (!provider) return;
    provider
      .get<any>("customer", id)
      .then((d) => setDoc(d))
      .finally(() => setLoading(false));
  }, [provider, id]);

  if (!provider) return null;
  if (loading) return <div className="text-muted-foreground p-6">Loading…</div>;
  if (!doc) return <div className="text-destructive p-6">Not found</div>;

  async function onSave() {
    if (!doc.name?.trim()) return alert("Name is required");
    if (doc.isTaxable && !doc.taxId?.trim()) return alert("Tax ID is required");

    const saved = await provider.save<any>("customer", doc);
    setDoc(saved);
    alert("Saved");
  }

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Customer: {doc.id}</h1>
          <p className="text-sm text-muted-foreground">
            Schema-driven form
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
