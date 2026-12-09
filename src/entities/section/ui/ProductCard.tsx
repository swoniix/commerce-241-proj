import type IProduct from "../model/IProduct";
import "./ProductCard.css";
import { Star } from 'lucide-react';
import { formatSales } from "../lib/formatSales";

export default function ProductCard({ product }: { product: IProduct }) {
  const filledStars = Math.round(product.rating);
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
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              fill={star <= product.rating ? '#f59e0b' : 'none'}
              color={star <= product.rating ? '#f59e0b' : '#d1d5db'}
            />
          ))}

          <span>{product.rating.toFixed(1)}</span>
          <span>({product.ratingCnt})</span>
          <span>•</span>
          <span>{formatSales(product.salesCnt)} sold</span>
        </div>
        {product.versions.length > 0 && (
          <div className="product-card-price">{product.versions[0].price} uah</div>
        )}
      </div>
    </div >
  );
}