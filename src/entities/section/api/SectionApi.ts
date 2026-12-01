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

const sections: ISection[] = [
  {
    id: "mask",
    slug: "face care",
    title: "BIODANCE Bio-Collagen Real Deep Mask for Hydrating & Plumping (4ea)",
    description: "Overnight Hydrogel Hydrating Face",
    products: []
  }
]