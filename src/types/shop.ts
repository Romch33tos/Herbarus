export type ShopLogoVariant =
    | 'ozon'
    | 'wb'
    | 'ym'
    | 'kuper'
    | 'site'
    | 'perekrestok';

export interface Shop {
    id: string;
    title: string;
    url: string;
    trustTag: string;
    note: string;
    metaLeft: string;
    metaRight: string;
    logoVariant: ShopLogoVariant;
    logo: string;
}
