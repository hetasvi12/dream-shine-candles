import { createContext, useContext } from "react";

export const StoreContext = createContext(null);

export function useConfig() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useConfig must be used inside <DataProvider>");
  return ctx;
}
