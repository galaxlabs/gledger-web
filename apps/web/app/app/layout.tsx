import AppShell from "@/components/layout/AppShell";
import { ProviderRoot } from "@/core/provider/ProviderContext";
import ProviderGet from "@/core/provider/ProviderGate";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProviderRoot>
      <AppShell>
        <ProviderGet>{children}</ProviderGet>
      </AppShell>
    </ProviderRoot>
  );
}
