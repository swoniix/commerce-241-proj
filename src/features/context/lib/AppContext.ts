import { createContext } from "react";
import type IAppContext from "../IAppContext";

const AppContext = createContext<IAppContext>({
  user: undefined,
  setUser(_) { throw "setUser not Implemented"; }
})

export default AppContext;