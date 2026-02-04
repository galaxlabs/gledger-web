"use client";

import React from "react";
import { useProvider } from "./ProviderContext";

export default function ProviderGate({ children }: { children: React.ReactNode }) {
  const provider = useProvider();

  if (!provider) {
    return (
      <div className="p-6 text-muted-foreground">
        Loading connection…
      </div>
    );
  }

  return <>{children}</>;
}
