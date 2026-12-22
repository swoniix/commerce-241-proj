import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type IProduct from "../../entities/section/model/IProduct";
import type IProductVersion from "../../entities/section/model/IProductVersion";
import ProductApi from "../../entities/product/api/ProductApi";
import "./ui/Product.css";
import { SiteButton } from "../../features/site_button/SiteButton";
import AppContext from "../../features/context/lib/AppContext";

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { cartService } = useContext(AppContext);
  const [product, setProduct] = useState<IProduct | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState(0);

  useEffect(() => {
    if (!slug) {
      setProduct(undefined);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    ProductApi.getBySlugOrId(slug)
      .then(loadedProduct => {
        setProduct(loadedProduct);
        setSelectedVersion(0);
      })
      .catch(() => setProduct(undefined))
      .finally(() => setIsLoading(false));
  }, [slug]);

  const buyClick = (version: IProductVersion) => {
    if (!cartService || !product) return;
    const productVersion = { ...version, product };

    if (cartService.isInCart(productVersion)) {
      navigate("/cart");
      return;
    }

    cartService.addProductVersion(productVersion);
  };

  const isVersionInCart = (version: IProductVersion) =>
    Boolean(cartService && product && cartService.isInCart({ ...version, product }));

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
        <img src={product.versions[selectedVersion]?.imgUrl ?? product.imageUrl} alt={product.id} />
      </div>
      <div className="product-page-right">
        <h2 className="product-title">{product?.title}</h2>
        <p className="product-descrip">{product.description}</p>
        {product.versions.length > 1 ?
          <div className="pv-container">
            {product.versions.map((pv, i) =>
              <div className={"pv-card " + (i == selectedVersion ? ' pv-card-selected' : '')} key={pv.id}>
                <img src={pv.imgUrl} alt={pv.id} onClick={() => setSelectedVersion(i)} />
                <p>{pv.titleAddon}</p>
                <b>{pv.price} uah</b>
                <SiteButton title={isVersionInCart(pv) ? "In cart" : "Buy"}
                  className="pv-button"
                  action={() => buyClick(pv)} />
              </div>)}
          </div>
          : product.versions[0] && (
            <div className="pv-single">
              <b className="pv-single-price">{product.versions[0].price} uah</b>
              <SiteButton
                title={isVersionInCart(product.versions[0]) ? "In cart" : "Buy"}
                className="pv-button"
                action={() => buyClick(product.versions[0])}
              />
            </div>
          )}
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
