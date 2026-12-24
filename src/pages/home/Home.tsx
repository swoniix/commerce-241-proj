import { useContext, useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";
import './ui/Home.css';
import AppContext from "../../features/context/lib/AppContext";

export default function Home() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const { setBusy, theme } = useContext(AppContext);

  useEffect(() => {
    setBusy(true);
    CategoryApi.getAll().then(setCategories).finally(() => setBusy(false))
  }, []);

  return (
    <>
      <div className="category-container">
        {categories.map((ctg) => (
          <div
            key={ctg.title}
            className="category-block"
            style={{
              backgroundColor: theme?.colorScheme.surfaceContainerHigh,
              color: theme?.colorScheme.onSurface,
            }}
          >
            <h2 style={{ ...theme?.typography.headlineMediumEmphasized, color: theme?.colorScheme.onSurface }}>{ctg.title}</h2>
            {ctg.items.map((item) => (
              <div key={item.subtitle} className="category-item">
                <Link to={`/section/${item.href}`} style={{ color: theme?.colorScheme.onSurface }}>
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
