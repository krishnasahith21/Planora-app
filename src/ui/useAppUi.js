import { createContext, useContext } from "react";

export const AppUiContext = createContext(null);

export function useAppUi() {
  const context = useContext(AppUiContext);
  if (!context) {
    throw new Error("useAppUi must be used within AppUiProvider");
  }
  return context;
}
