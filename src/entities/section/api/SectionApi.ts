import type ISection from "../model/ISection";
import sections from "./ApiMock" 

export default class SectionApi {
  static getBySlug(slug: string): Promise<ISection> {
    return new Promise((resolve, reject) => {
      let section = sections.find(s => s.slug == slug);
      setTimeout(() => section
        ? resolve(section)
        : reject("slug not found: " + slug),
        600);
    });
  }
}


