import { createContext, useContext } from "react";
import type { Heading } from "../../data/docs";

export const TocContext = createContext<Heading[]>([]);

export function useDocToc() {
  return useContext(TocContext);
}
