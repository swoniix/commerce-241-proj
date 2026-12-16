import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Star from "lucide-react/icons/star";

import type IProduct from "../model/IProduct";
import type ICart from "../../cart/model/ICart";
import AppContext from "../../../features/context/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../../features/site_button/SiteButton";
import { formatSales } from "../lib/formatSales";
import "./ProductCard.css";
import CartService from "../../cart/lib/CartService";

export default function ProductCard({ product }: { product: IProduct }) {
  const { activeCart, setActiveCart } = useContext(AppContext);
  const navigate = useNavigate();
  const version = product.versions[0];
  const isInCart = Boolean(
    version && activeCart.items.find(i =>
      i.productId === product.id && i.productVersion.id === version.id
    )
  );

  const toCartClick = () => {
    if (!version) {
      return;
    }

    if (activeCart.items.find(i =>
      i.productId === product.id && i.productVersion.id === version.id
    )) {
      navigate('/cart');
    }
    else {
      const newCart: ICart = {
        ...activeCart,
        items: [
          ...activeCart.items,
          {
            id: Math.random().toString(),
            productId: product.id,
            productVersion: {
              ...product.versions[0],
              product,
            },
            quantity: 1,
            price: product.versions[0].price,
          }
        ],
      };
      //счет цен
      CartService.calcPrices(newCart);

      setActiveCart(newCart);
    }
  };

  const toOptionsClick = () => {
    navigate(`/product/${product.slug || product.id}`)
  }

  return (
    <div className="product-card">
      <div className="product-card-banner">
        {product.banner && <span>{product.banner}</span>}
      </div>

      <div className="products-card-img">
        <img src={product.imageUrl} alt={product.title} />
      </div>

      <div className="product-card-versions">
        {product.versions.length > 1 ? (
          !product.versions[0].color ? (
            <i>+{product.versions.length} options</i>
          ) : (
            product.versions.map(version => (
              <div
                key={version.id}
                className="color-version"
                style={{ backgroundColor: version.color || "transparent" }}
              />
            ))
          )
        ) : null}
      </div>

      <div className="product-card-info">
        <h4 className="product-card-title">{product.title}</h4>
        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-rating">
          {[1, 2, 3, 4, 5].map(star => (
            <Star
              key={star}
              size={14}
              fill={star <= product.rating ? "#f59e0b" : "none"}
              color={star <= product.rating ? "#f59e0b" : "#d1d5db"}
            />
          ))}
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.ratingCnt})</span>
          <span>•</span>
          <span>{formatSales(product.salesCnt)} sold</span>
        </div>

        {product.versions.length > 0 && (
          <div className="product-card-price">
            <b><strong>{product.versions[0].price} </strong>uah</b>
          </div>
        )}

        {isInCart ? (
          <SiteButton
            className="product-card-button"
            title="In cart"
            action={toCartClick}
          />
        ) : product.versions.length === 0 ? (
          <SiteButton
            className="product-card-button"
            title="Price unavailable"
            buttonType={ButtonTypes.disabled}
          />
        ) : product.versions.length === 1 ? (
          <SiteButton
            className="product-card-button"
            title="Buy"
            buttonType={ButtonTypes.primary}
            action={toCartClick}
          />
        ) : (
          <SiteButton
            action={toOptionsClick}
            className="product-card-button"
            title="View options"
            buttonType={ButtonTypes.secondary}
          />
        )}
      </div>
    </div>
  );
}
