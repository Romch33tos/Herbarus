import type { Shop, ShopLogoVariant } from '../../../types';
import styles from './Shops.module.css';

interface ShopTileProps {
    shop: Shop;
}

function renderLogo(variant: ShopLogoVariant) {
    switch (variant) {
        case 'ozon':
            return (
                <div className={`${styles.logoBox} ${styles.logoOzon}`} aria-hidden="true">
                    <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    >
                        <circle cx="12" cy="12" r="8.5" />
                        <circle cx="12" cy="12" r="3.2" />
                    </svg>
                </div>
            );
        case 'wb':
            return (
                <div className={`${styles.logoBox} ${styles.logoWb}`} aria-hidden="true">
                    <span className={styles.logoWbText}>WB</span>
                </div>
            );
        case 'ym':
            return (
                <div className={`${styles.logoBox} ${styles.logoYm}`} aria-hidden="true">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                </div>
            );
        case 'kuper':
            return (
                <div className={`${styles.logoBox} ${styles.logoKuper}`} aria-hidden="true">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="9.5" />
                        <polyline points="12 7 12 12 15.5 14" />
                    </svg>
                </div>
            );
        case 'site':
            return (
                <div className={`${styles.logoBox} ${styles.logoSite}`} aria-hidden="true">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 28 28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 23C5 12.5 12.5 5 23 5C23 15.5 15.5 23 5 23Z" />
                        <path d="M5 23C11 17 17 11 23 5" />
                    </svg>
                </div>
            );
        case 'perekrestok':
            return (
                <div
                    className={`${styles.logoBox} ${styles.logoPerekrestok}`}
                    aria-hidden="true"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 3C7.5 3 4 6.5 4 11C4 16.5 12 21 12 21C12 21 20 16.5 20 11C20 6.5 16.5 3 12 3Z" />
                        <path d="M12 8V14M9 11H15" />
                    </svg>
                </div>
            );
    }
}

export function ShopTile({ shop }: ShopTileProps) {
    return (
        <a
            href={shop.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.shopTile}
        >
            <div>
                <div className={styles.shopTopRow}>
                    <div className={styles.shopBrandGroup}>
                        {renderLogo(shop.logoVariant)}
                        <div className={styles.shopTitleWrap}>
                            <span className={styles.shopTitle}>{shop.title}</span>
                            <span className={styles.trustTag}>
                                <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                {shop.trustTag}
                            </span>
                        </div>
                    </div>
                </div>
                <p className={styles.shopNote}>{shop.note}</p>
            </div>
            <div className={styles.shopFooterMeta}>
                <span>{shop.metaLeft}</span>
                <span>{shop.metaRight}</span>
            </div>
        </a>
    );
}
