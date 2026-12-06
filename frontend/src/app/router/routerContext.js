import { createContext, useContext } from "react";

export const RouterContext = createContext({
  pathname: "/",
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}
