import type { Shop } from '../../../types';
import styles from './Shops.module.css';

interface ShopTileProps {
    shop: Shop;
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
                        <div className={styles.logoBox}>
                            <img
                                className={styles.logoImage}
                                src={`${import.meta.env.BASE_URL}${shop.logo}`}
                                alt={shop.title}
                                loading="lazy"
                            />
                        </div>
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
