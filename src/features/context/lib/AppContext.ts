import { createContext } from "react";
import type IAppContext from "../IAppContext";

const AppContext = createContext<IAppContext>({
  user: undefined,
  setUser(_) { throw "setUser not Implemented"; },
  isBusy: false,
  setBusy(_) { throw "setBusy not Implemented" }
})

export default AppContext;