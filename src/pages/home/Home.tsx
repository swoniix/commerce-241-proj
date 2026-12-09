import { useContext, useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";
import './ui/Home.css';
import AppContext from "../../features/context/lib/AppContext";

export default function Home() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const { setBusy } = useContext(AppContext);

  useEffect(() => {
    setBusy(true);
    CategoryApi.getAll().then(setCategories).finally(() => setBusy(false))
  }, []);

  return (
    <>
      <div className="category-container">
        {categories.map((ctg) => (
          <div key={ctg.title} className="category-block">
            <h2>{ctg.title}</h2>
            {ctg.items.map((item) => (
              <div key={item.subtitle} className="category-item">
                <Link to={`/section/${item.href}`}>
                  <img src={item.imageUrl} alt={item.subtitle} />
                  <span className="subtitle">{item.subtitle}</span>
                </Link>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}