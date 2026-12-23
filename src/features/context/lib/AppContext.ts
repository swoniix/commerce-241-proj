import { createContext } from "react";
import type IAppContext from "../IAppContext";
import CartService from "../../../entities/cart/lib/CartService";

const missingProvider = () => {
    throw new Error("AppContext must be used within AppContext.Provider");
};

const AppContext = createContext<IAppContext>({
    theme: undefined,
    setTheme: missingProvider,
    user: undefined,
    setUser: missingProvider,
    isBusy: false,
    setBusy: missingProvider,
    addToast: missingProvider,
    activeCart: CartService.emptyCart,
    setActiveCart: missingProvider,
    cartService: undefined,
    showModal: missingProvider,
});

export default AppContext;
