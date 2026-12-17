/** Whole numbers stay whole, everything else gets two decimals. */
export function formatAmount(value: number): string {
    return value % 1 === 0 ? String(value) : value.toFixed(2);
}

export function formatMultiUnits(grams: number): string {
    const oz = (grams / 28.3495231).toFixed(2);
    const lbs = (grams / 453.59237).toFixed(2);
    return `${Math.round(grams)}g / ${oz}oz / ${lbs} pounds`;
}
