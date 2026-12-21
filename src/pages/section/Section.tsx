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
  const totalPage = section?.pagination?.totalPages ?? 0
  const currentPage = Number(page || 1);
  let firstPage = 1;

  if (currentPage > 3) {
    firstPage = currentPage - 2;
  }
  const pagesToShow = Math.min(3, totalPage - firstPage + 1);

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
              <h2 className="other-sections__title"></h2>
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
              <div className="products-paginator" aria-label="Pagination">
                {currentPage > 1 ? (
                  <Link
                    className="products-paginator__link"
                    to={`/section/${section.slug}/${currentPage - 1}`}
                    aria-label="Предыдущая страница"
                  >
                    <ChevronLeft />
                  </Link>
                ) : (
                  <span
                    className="products-paginator__link products-paginator__link--disabled"
                    aria-disabled="true"
                    aria-label="Предыдущая страница"
                  >
                    <ChevronLeft />
                  </span>
                )}

                {Array.from({ length: pagesToShow }, (_, index) => {
                  const pageNumber = firstPage + index;
                  const isCurrentPage = pageNumber === section.pagination?.page;

                  return (
                    <Link
                      key={pageNumber}
                      to={`/section/${section.slug}/${pageNumber}`}
                      className={isCurrentPage ? "products-paginator__link products-paginator__link--active" : "products-paginator__link"}
                      aria-current={isCurrentPage ? "page" : undefined}
                    >
                      {pageNumber}
                    </Link>
                  );
                })}

                {currentPage < totalPage ? (
                  <Link
                    className="products-paginator__link"
                    to={`/section/${section.slug}/${currentPage + 1}`}
                    aria-label="Следующая страница"
                  >
                    <ChevronRight />
                  </Link>
                ) : (
                  <span
                    className="products-paginator__link products-paginator__link--disabled"
                    aria-disabled="true"
                    aria-label="Следующая страница"
                  >
                    <ChevronRight />
                  </span>
                )}
              </div>
            )}
          </section>
        </div>}
  </>;
}
