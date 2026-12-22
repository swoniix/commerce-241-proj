import type ISection from "../model/ISection";
import sections from "./ApiMock";

export default class SectionApi {
  static #cache: Record<string, ISection> = {};

  static getBySlug(slug: string, page: number = 1, pageSize: number = 4): Promise<ISection> {
    return new Promise((resolve, reject) => {
      const cachedSection = SectionApi.#cache[slug];
      const paginate = (section: ISection): ISection => {
        const startIndex = pageSize * (page - 1);
        const endIndex = pageSize * page;

        return {
          ...section,
          products: section.products.slice(startIndex, endIndex),
          pagination: {
            page,
            pageSize,
            totalItems: section.products.length,
            totalPages: Math.ceil(section.products.length / pageSize),
          },
        };
      };

      if (cachedSection) {
        resolve(paginate(cachedSection));
        return;
      }

      const section = sections.find(s => s.slug === slug);
      setTimeout(
        section
          ? () => {
            SectionApi.#cache[slug] = section;
            resolve(paginate(section));
          }
          : () => reject("slug not found: " + slug),
        600,
      );
    });
  }
}
