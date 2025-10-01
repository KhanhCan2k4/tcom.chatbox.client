"use client";
import { createContext, useContext, useState } from "react";

export type Scope = "intenal" | "external";
const ScopeContext = createContext<{ scope: Scope; setScope: (scope: Scope) => void }>({
  scope: "intenal",
  setScope: () => {},
});

export const ScopeProvider = ({
  children,
  defaultScope = "intenal",
}: {
  children: React.ReactNode;
  defaultScope?: Scope;
}) => {
  const [scope, setScope] = useState(defaultScope);
  return <ScopeContext.Provider value={{ scope, setScope }}>{children}</ScopeContext.Provider>;
};

export const useScope = () => useContext(ScopeContext);
