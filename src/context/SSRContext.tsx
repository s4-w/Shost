import React, { createContext, useContext } from "react";

export type SSRComponentMap = Record<string, React.ComponentType<any>>;

const SSRContext = createContext<SSRComponentMap | null>(null);

export const SSRProvider = SSRContext.Provider;

export function useSSRComponent<T extends React.ComponentType<any>>(
  key: string,
  LazyComponent: T
): T {
  const map = useContext(SSRContext);
  if (map && map[key]) {
    return map[key] as T;
  }
  return LazyComponent;
}
