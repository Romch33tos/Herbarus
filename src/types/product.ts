export type ProductCategory = 'tea-herbs' | 'herbal' | 'classic' | 'gifts';

export type ProductTheme =
    | 'theme-mint'
    | 'theme-terracotta'
    | 'theme-honey'
    | 'theme-lavender'
    | 'theme-berry';

export type CategoryFilter = 'all' | ProductCategory;

export interface Product {
    id: string;
    title: string;
    category: ProductCategory;
    categoryName: string;
    sachets: string;
    theme: ProductTheme;
    ingredients: string;
    taste: string;
    brew: string;
    pairing: string;
    artSvg: string;
}
