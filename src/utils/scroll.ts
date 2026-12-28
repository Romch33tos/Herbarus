export function scrollToId(id: string, behavior: ScrollBehavior = 'smooth'): void {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
    }
}

export function scrollToProduct(productId: string): HTMLElement | null {
    const el = document.getElementById(`product-${productId}`);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return el;
}
