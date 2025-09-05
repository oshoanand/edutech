"use client";

import type { Dispatch, SetStateAction, FC } from "react";
import { Camera, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface AppHeaderProps {
  filter: string;
  setFilter: Dispatch<SetStateAction<string>>;
}

const AppHeader: FC<AppHeaderProps> = ({ filter, setFilter }) => {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Frame Shot
          </h1>
        </div>
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Filter by tag or author..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
