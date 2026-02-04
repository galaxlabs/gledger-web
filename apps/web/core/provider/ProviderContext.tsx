"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { IProvider } from "./IProvider";
import { ConnectionStore } from "../connections/ConnectionStore";
import { GledgerProvider } from "./GledgerProvider";

const ProviderCtx = createContext<IProvider | null>(null);

export function ProviderRoot({ children }: { children: React.ReactNode }) {
  const [provider, setProvider] = useState<IProvider | null>(null);

  useEffect(() => {
    ConnectionStore.ensureDefault();
    const conn = ConnectionStore.getActive();
    if (!conn) return;

    // for now ONLY gledger
    setProvider(new GledgerProvider(conn));
  }, []);

  return <ProviderCtx.Provider value={provider}>{children}</ProviderCtx.Provider>;
}

export function useProvider() {
  return useContext(ProviderCtx);
}
