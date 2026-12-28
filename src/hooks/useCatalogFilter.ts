import { useCallback, useMemo, useState } from 'react';
import { PRODUCTS } from '../data';
import type { CategoryFilter, Product } from '../types';

export function useCatalogFilter() {
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
    const [openProductId, setOpenProductId] = useState<string | null>(null);
    const [highlightedId, setHighlightedId] = useState<string | null>(null);

    const filteredProducts = useMemo<Product[]>(() => {
        if (activeCategory === 'all') return PRODUCTS;
        return PRODUCTS.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    const toggleAccordion = useCallback((id: string) => {
        setOpenProductId((prev) => (prev === id ? null : id));
    }, []);

    const highlightProduct = useCallback((id: string) => {
        setActiveCategory('all');
        setOpenProductId(id);
        setHighlightedId(id);
        window.setTimeout(() => {
            setHighlightedId((prev) => (prev === id ? null : prev));
        }, 3500);
    }, []);

    return {
        activeCategory,
        setActiveCategory,
        filteredProducts,
        openProductId,
        toggleAccordion,
        highlightedId,
        highlightProduct,
    };
}
