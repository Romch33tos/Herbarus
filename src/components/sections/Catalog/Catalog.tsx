import { useEffect } from 'react';
import { SectionIntro } from '../../ui';
import { useCatalogFilter, useRevealOnScroll } from '../../../hooks';
import { FilterPills } from './FilterPills';
import { ProductCard } from './ProductCard';
import styles from './Catalog.module.css';

interface CatalogProps {
    externalHighlightId: string | null;
    onHighlightConsumed: () => void;
}

export function Catalog({ externalHighlightId, onHighlightConsumed }: CatalogProps) {
    const toolbarRef = useRevealOnScroll<HTMLDivElement>();
    const {
        activeCategory,
        setActiveCategory,
        filteredProducts,
        openProductId,
        toggleAccordion,
        highlightedId,
        highlightProduct,
    } = useCatalogFilter();

    useEffect(() => {
        if (externalHighlightId) {
            highlightProduct(externalHighlightId);
            onHighlightConsumed();
        }
    }, [externalHighlightId, highlightProduct, onHighlightConsumed]);

    const effectiveHighlighted = externalHighlightId ?? highlightedId;

    return (
        <section id="catalog" className={styles.section}>
            <div className="container">
                <SectionIntro
                    label="Чайная коллекция"
                    heading="Выберите купаж под своё настроение"
                    sub="Нажмите на любую карточку вкуса, чтобы открыть идеальную температуру заваривания и гастрономические сочетания."
                />

                <div ref={toolbarRef} className={`${styles.toolbar} fade-up`}>
                    <FilterPills activeCategory={activeCategory} onChange={setActiveCategory} />
                </div>

                <div className={styles.productsGrid}>
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isOpen={openProductId === product.id}
                            isHighlighted={effectiveHighlighted === product.id}
                            onToggle={toggleAccordion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
