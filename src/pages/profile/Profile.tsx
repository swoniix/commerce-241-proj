import { useContext, useEffect } from "react"
import AppContext from "../../features/context/lib/AppContext"
import { useNavigate } from "react-router-dom"
import "./ui/Profile.css"
import UserService from "../../entities/user/lib/UserService"
import CartService from "../../entities/cart/lib/CartService"

export default function Profile() {
  const { user, setUser, setActiveCart } = useContext(AppContext)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate("/auth")
    }
  }, [user]);

  const onExitClick = () => {
    if (confirm("Are you sure in exit and removing all items in basket?")) {
      UserService.deleteLocal();
      setUser(undefined);
      CartService.deleteLocal()
      setActiveCart(CartService.emptyCart);
    }
  }
  
  return (
    <div className="container-page-prof">
      <h1>My spot💜</h1>
      <img src={user?.imageUrl} className="prof-img" />
      <button className="button-out" onClick={onExitClick}> Sign out</button>
    </div>
  )
}