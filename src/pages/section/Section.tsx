import { Link, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import ChevronLeft from "lucide-react/icons/chevron-left";
import ChevronRight from "lucide-react/icons/chevron-right";

import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import type IProduct from "../../entities/section/model/IProduct";
import type ICategory from "../../entities/category/model/ICategory";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";

import './ui/Section.css';
import CategoryApi from "../../entities/category/api/CategoryApi";
import ProductCard from "../../entities/section/ui/ProductCard";

export default function Selection() {
  const { slug, page } = useParams();
  const [section, setSection] = useState<ISection>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const categoriesListRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    CategoryApi.getAll().then(setCategories);
    if (slug) {
      setIsLoading(true);
      SectionApi
        .getBySlug(slug, Number(page || 1))
        .then(setSection)
        .catch(_ => {
          setSection(undefined);
        })
        .finally(() => setIsLoading(false));
    }
    else {
      setSection(undefined);
      setIsLoading(false);
    }

  }, [slug, page]);

  useEffect(() => {
    const list = categoriesListRef.current;
    if (!list) return;

    const updateScrollButtons = () => {
      setCanScrollLeft(list.scrollLeft > 0);
      setCanScrollRight(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
    };

    updateScrollButtons();
    list.addEventListener("scroll", updateScrollButtons);
    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(list);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      list.removeEventListener("scroll", updateScrollButtons);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [categories, isLoading, section]);

  const scrollCategories = (direction: -1 | 1) => {
    const list = categoriesListRef.current;
    if (!list) return;

    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  };

  const currentPage = section?.pagination?.page ?? 1;
  const totalPages = section?.pagination?.totalPages ?? 1;
  let pages: (number | string)[] = [];

  if (totalPages <= 5) {
    pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  } else if (currentPage <= 3) {
    pages = [1, 2, 3, "...", totalPages];
  } else if (currentPage >= totalPages - 2) {
    pages = [1, "...", totalPages - 2, totalPages - 1, totalPages];
  } else {
    pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }

  return <>
    {isLoading ? <div className="busy-wrapper"><img src="/loading.gif" alt="Loading..." /></div>
      : !section ? <p>Section not found</p>
        : <div className="selection-layout">
          <aside className="sidebar">
            <div className="sidebar-photo-wrap">
              <img
                className="sidebar-photo-card"
                src="/sidebar.jpg"
                alt={section.title}
              />
              <div className="sidebar-overlay">
                <h2 className="results-title">{section.title}</h2>
                <p className="results-subtitle">{section.description}</p>

              </div>
            </div>
          </aside>

          <section className="selection-content">
            <div className="other-sections">
              <div className="other-sections__carousel">
                <button
                  className="other-sections__scroll-button"
                  type="button"
                  aria-label="Прокрутити категорії ліворуч"
                  disabled={!canScrollLeft}
                  onClick={() => scrollCategories(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <div className="other-sections__grid" ref={categoriesListRef}>
                  {categories
                    .reduce((acc: ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                    .filter(item => item.href !== slug)
                    .map(item => (
                      <Link key={item.href} className="other-sections__item" to={`/section/${item.href}`}>
                        <div className="other-sections__img">
                          <img src={item.imageUrl} alt={item.subtitle} loading="lazy" />
                        </div>
                        <span className="other-sections__name">{item.subtitle}</span>
                      </Link>
                    ))}
                </div>
                <button
                  className="other-sections__scroll-button"
                  type="button"
                  aria-label="to right"
                  disabled={!canScrollRight}
                  onClick={() => scrollCategories(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="product-grid">
              {section.products?.map((product: IProduct) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {section.pagination && section.pagination.totalPages > 1 && (
              <div className="products-paginator">
                {section.pagination.page <= 1
                  ? <span className="products-paginator__link products-paginator__link--disabled" aria-label="Предыдущая страница">
                    <ChevronLeft />
                  </span>
                  : <Link className="products-paginator__link" to={`/section/${section.slug}/${section.pagination.page - 1}`} aria-label="Предыдущая страница">
                    <ChevronLeft />
                  </Link>}

                {pages.map((page, i) =>
                  page === "..." ? (
                    <span key={`dots-${i}`} className="products-paginator__dots">...</span>
                  ) : page === currentPage ? (
                    <span key={page} className="products-paginator__link products-paginator__link--active">
                      {page}
                    </span>
                  ) : (
                    <Link key={page} className="products-paginator__link" to={`/section/${section.slug}/${page}`}>
                      {page}
                    </Link>
                  )
                )}
                {section.pagination.page >= section.pagination.totalPages
                  ? <span className="products-paginator__link products-paginator__link--disabled" aria-label="Следующая страница">
                    <ChevronRight />
                  </span>
                  : <Link className="products-paginator__link" to={`/section/${section.slug}/${section.pagination.page + 1}`} aria-label="Следующая страница">
                    <ChevronRight />
                  </Link>}
              </div>
            )}
          </section>
        </div>}
  </>;
}
