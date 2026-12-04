import type IProduct from "../model/IProduct";
import "./ProductCard.css";

export default function ProductCard({ product }: { product: IProduct }) {
  return (
    <div className="product-card">
      <div className="product-card-banner">
        {product.banner && <span>{product.banner}</span>}
      </div>
      <div className="products-card-img">
        <img src={`${product.imageUrl}`} />
      </div>
      <div className="product-card-versions">
        {product.versions.length > 1 && (
          !product.versions[0].color
            ? <i>+{product.versions.length} options</i>
            : product.versions.map(v => (
              <div
                key={v.id}
                className="color-version"
                style={{ backgroundColor: v.color || 'transparent' }}
              />
            ))
        )}
      </div>
      <div className="product-card-info">
        <h4 className="product-card-title">{product.title}</h4>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-rating">
          ⭐ {product.rating} ({product.ratingCnt})
        </div>
        {product.versions.length > 0 && (
          <div className="product-card-price">{product.versions[0].price} uah</div>
        )}
      </div>

    </div >
  );
}