import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type IProduct from "../../entities/section/model/IProduct";
import ProductApi from "../../entities/product/api/ProductApi";
import "./ui/Product.css";
import { SiteButton } from "../../features/site_button/SiteButton";

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState<IProduct | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setProduct(undefined);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    ProductApi.getBySlugOrId(slug)
      .then(setProduct)
      .catch(() => setProduct(undefined))
      .finally(() => setIsLoading(false));
  }, [slug]);

  if (isLoading) {
    return (
      <div className="busy-wrapper">
        <img src="/loading.gif" alt="Loading..." />
      </div>
    );
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return <>
    <div className="product-page-container">
      <div className="product-page-left">
        <img src={product.imageUrl} alt={product.id} />
      </div>
      <div className="product-page-right">
        <h2>{product?.title}</h2>
        <p>{product.description}</p>
        {product.versions.length > 1 &&
          <div className="pv-container">
            {product.versions.map(pv =>
              <div className="pv-card" key={pv.id}>
                <img src={pv.imgUrl} alt={pv.id} />
                <p>{pv.titleAddon}</p>
                <b>{pv.price} uah</b>
                <SiteButton title="Buy" />
              </div>)}
          </div>}
      </div>
    </div>
  </>;
}
/*
Схеми передачі даних між сторінками
-- внутрішня - передача обєʼкту застосунку за посиланням
   "+" швидкість
   "-" відсутність історії
-- зовнішня - формування посилання за параметрами в адресі та перехід
   "-" потреба додаткового запиту
   "+" існування "самостійного" посилання
*/
