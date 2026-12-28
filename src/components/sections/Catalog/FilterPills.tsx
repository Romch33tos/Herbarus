import { CATEGORY_OPTIONS } from '../../../constants';
import type { CategoryFilter } from '../../../types';
import styles from './Catalog.module.css';

interface FilterPillsProps {
    activeCategory: CategoryFilter;
    onChange: (category: CategoryFilter) => void;
}

export function FilterPills({ activeCategory, onChange }: FilterPillsProps) {
    return (
        <div className={styles.filterPills} role="tablist" aria-label="Категории чая">
            {CATEGORY_OPTIONS.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === option.value}
                    className={`${styles.pillBtn} ${activeCategory === option.value ? styles.pillActive : ''}`}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
