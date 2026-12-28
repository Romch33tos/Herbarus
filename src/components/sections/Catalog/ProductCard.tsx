import type { Product } from '../../../types';
import styles from './Catalog.module.css';

interface ProductCardProps {
    product: Product;
    isOpen: boolean;
    isHighlighted: boolean;
    onToggle: (id: string) => void;
}

export function ProductCard({ product, isOpen, isHighlighted, onToggle }: ProductCardProps) {
    const cardClass = [
        styles.productCard,
        styles[product.theme],
        isOpen ? styles.isOpen : '',
        isHighlighted ? styles.isHighlighted : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <article
            id={`product-${product.id}`}
            className={cardClass}
            onClick={() => onToggle(product.id)}
        >
            <div className={styles.boxShowcase}>
                <span className={styles.categoryChip}>{product.categoryName}</span>
                <div className={styles.herbarus3dBox} aria-hidden="true">
                    <div className={styles.boxBrandHeader}>
                        <span className={styles.boxBrandName}>HERBARUS</span>
                        <span className={styles.boxBrandSub}>с заботой в деталях</span>
                    </div>
                    <div
                        className={styles.boxArtCenter}
                        dangerouslySetInnerHTML={{ __html: product.artSvg }}
                    />
                    <div className={styles.boxFlavorFooter}>
                        <span className={styles.boxFlavorTitle}>{product.title}</span>
                        <span className={styles.boxSachetCount}>{product.sachets}</span>
                    </div>
                </div>
            </div>
            <div className={styles.productBody}>
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productTaste}>{product.taste}</p>
                <p className={styles.productComp}>
                    <strong>Состав:</strong> {product.ingredients}
                </p>

                <div className={styles.recipeAccordion}>
                    <div className={styles.recipeAccordionHead}>
                        <span>Рецепт чашки и фудпейринг</span>
                        <span className={styles.recipeChevron}>▾</span>
                    </div>
                    <div className={styles.recipeAccordionBody}>
                        <p className={styles.recipeLine}>Заваривание: {product.brew}</p>
                        <p className={styles.pairingLine}>
                            <strong>Идеально сочетается с:</strong> {product.pairing}
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}
