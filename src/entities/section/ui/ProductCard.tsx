import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Star from "lucide-react/icons/star";

import type IProduct from "../model/IProduct";
import AppContext from "../../../features/context/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../../features/site_button/SiteButton";
import { formatSales } from "../lib/formatSales";
import "./ProductCard.css";

export default function ProductCard({ product }: { product: IProduct }) {
  const { cartService, addToast } = useContext(AppContext);
  const navigate = useNavigate();
  const [selectedVersionId, setSelectedVersionId] = useState(product.versions[0]?.id);
  const hasSelectableColorVersions = product.versions.length > 1 && Boolean(product.versions[0].color);
  const version = hasSelectableColorVersions
    ? product.versions.find(item => item.id === selectedVersionId) ?? product.versions[0]
    : product.versions[0];
  const productVersion = version ? { ...version, product } : undefined;
  const isInCart = Boolean(productVersion && cartService?.isInCart(productVersion));

  const toCartClick = () => {
    if (!productVersion || !cartService) return;

    if (isInCart) {
      navigate('/cart');
      return;
    }

    if (cartService.addProductVersion(productVersion)) {
      addToast({
        id: undefined,
        message: `${product.title} added to cart`,
        interval: 3,
        isUrgent: false,
      });
    }
  };

  const toOptionsClick = () => {
    navigate(`/product/${product.slug || product.id}`)
  }


  const prices = product.versions.map(version => version.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceText = hasSelectableColorVersions && version
    ? `${version.price}`
    : minPrice === maxPrice
      ? `${minPrice}`
      : `${minPrice}-${maxPrice}`;

  return (
    <div className="product-card">
      <div className="product-card-banner">
        {product.banner && <span>{product.banner}</span>}
      </div>

      <Link className="products-card-img" to={`/product/${product.slug || product.id}`} >
        <img src={version?.imgUrl || product.imageUrl} alt={product.title} />
      </Link>

      <div className="product-card-versions">
        {product.versions.length > 1 ? (
          !product.versions[0].color ? (
            <i>+{product.versions.length} options</i>
          ) : (
            product.versions.map(version => (
              <button
                key={version.id}
                type="button"
                className="color-version"
                style={{ backgroundColor: version.color || "transparent" }}
                aria-label={`Выбрать версию ${version.titleAddon || version.color}`}
                aria-pressed={version.id === selectedVersionId}
                onClick={() => setSelectedVersionId(version.id)}
              />
            ))
          )
        ) : null}
      </div>

      <div className="product-card-info">
        <h4 className="product-card-title">{product.title}</h4>
        {product.description && <p className="product-card-desc">{product.description}</p>}
        <p className="product-card-id">{product.id}</p>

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
            <b><strong>{priceText}</strong> грн</b>
          </div>
        )}

        {isInCart ? (
          <SiteButton
            className="product-card-button"
            title="До кошику"
            action={toCartClick}
          />
        ) : product.versions.length === 0 ? (
          <SiteButton
            className="product-card-button"
            title="Ціна недоступна"
            buttonType={ButtonTypes.disabled}
          />
        ) : product.versions.length === 1 ? (
          <SiteButton
            className="product-card-button"
            title="Придбати"
            buttonType={ButtonTypes.primary}
            action={toCartClick}
          />
        ) : hasSelectableColorVersions ? (
          <SiteButton
            action={toCartClick}
            className="product-card-button"
            title="Придбати вибрану версію"
            buttonType={ButtonTypes.primary}
          />
        ) : (
          <SiteButton
            action={toOptionsClick}
            className="product-card-button"
            title="До опцій"
            buttonType={ButtonTypes.secondary}
          />
        )}
      </div>
    </div>
  );
}
