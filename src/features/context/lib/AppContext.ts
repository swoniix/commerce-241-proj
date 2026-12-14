import { createContext } from "react";
import type IAppContext from "../IAppContext";
import type ICart from "../../../entities/cart/model/ICart";
import CartService from "../../../entities/cart/lib/CartService";

const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) { throw "setUser Not Implemented"; },
    isBusy: false,
    setBusy(_) { throw "setBusy Not Implemented"; },
    addToast(_) { throw "addToast Not Implemented"; },
    activeCart: CartService.emptyCart,
    setActiveCart: function (_: ICart): void {
        throw new Error("Function not implemented.");
    }
});

export default AppContext;
