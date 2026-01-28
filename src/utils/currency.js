export function formatCLP(amount) {
    const n = Number(amount ?? 0) || 0;
    const rounded = Math.round(n);
    return new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(rounded);
}
