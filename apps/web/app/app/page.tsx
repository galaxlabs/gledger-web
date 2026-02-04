"use client";

import { useEffect, useState } from "react";
import { useProvider } from "@/core/provider/ProviderContext";

export default function Page() {
  const provider = useProvider();
  const [msg, setMsg] = useState("Checking...");

  if (!provider) {
    return (
      <div className="space-y-2">
        <h1 className="text-xl font-semibold">Provider Test</h1>
        <div className="text-muted-foreground">Loading provider…</div>
      </div>
    );
  }

  useEffect(() => {
    provider
      .testConnection()
      .then((r) => setMsg(r.ok ? "OK ✅" : `Fail ❌ ${r.message}`));
  }, [provider]);

  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">Provider Test</h1>
      <div>Active Provider: {provider.label}</div>
      <div>Status: {msg}</div>
    </div>
  );
}
