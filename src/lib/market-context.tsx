"use client";

import React, { createContext, useContext, useState } from "react";

export type MarketRegion = "global" | "india";

interface MarketContextValue {
  market: MarketRegion;
  setMarket: (market: MarketRegion) => void;
  toggleMarket: () => void;
}

const MarketContext = createContext<MarketContextValue | null>(null);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [market, setMarket] = useState<MarketRegion>("global");

  const toggleMarket = () => {
    setMarket((prev) => (prev === "global" ? "india" : "global"));
  };

  return (
    <MarketContext.Provider value={{ market, setMarket, toggleMarket }}>
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket(): MarketContextValue {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error("useMarket must be used inside MarketProvider");
  }
  return ctx;
}
