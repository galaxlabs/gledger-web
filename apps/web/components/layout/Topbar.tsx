"use client";

import { Button } from "@/components/ui/button";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex h-12 items-center justify-between px-3 md:px-4">
        <div className="flex items-center gap-3">
          <div className="font-semibold tracking-wide">Gledger</div>
          <div className="hidden md:flex text-sm text-muted-foreground">
            Business Suite
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Search</Button>
          <Button size="sm">New</Button>
        </div>
      </div>
    </header>
  );
}
