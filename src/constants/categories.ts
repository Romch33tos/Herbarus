import type { CategoryFilter } from '../types';

export interface CategoryOption {
    value: CategoryFilter;
    label: string;
}

export const CATEGORY_OPTIONS: CategoryOption[] = [
    { value: 'all', label: 'Все вкусы (12)' },
    { value: 'tea-herbs', label: 'Чай с травами' },
    { value: 'herbal', label: 'Травяные напитки' },
    { value: 'classic', label: 'Классический чай' },
    { value: 'gifts', label: 'Подарочные наборы' },
];
