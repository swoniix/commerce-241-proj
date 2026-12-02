import { useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";
import './ui/Home.css';

export default function Home() {
  const [categories, setCategories] = useState<ICategory[]>([]);

  useEffect(() => {
    CategoryApi.getAll().then(setCategories);
  }, []);

  return (
    <>
      <h1>Explore new stuff!!</h1>
      <p>blah blah blah</p>
      <div className="category-container">
        {categories.map((ctg) => (
          <div key={ctg.title} className="category-block">
            <h2>{ctg.title}</h2>
            {ctg.items.map((item) => (
              <div key={item.subtitle} className="category-item">
                <Link to={`/section/${item.href}`}>
                  <img src={item.imageUrl} alt={item.subtitle} />
                  <span>{item.subtitle}</span>
                </Link>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}