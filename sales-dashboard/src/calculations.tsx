import type { Sale } from './sales';

export default function totalRevenue(sales: Sale[]): number {
    return sales.reduce((sum, sale) =>
        sum + (Number.isFinite(sale.revenue) ? sale.revenue : 0), 0);
}

export function averageSales(sales: Sale[]): number {
    const validSales = sales.filter((sale) => Number.isFinite(sale.revenue));
    if (validSales.length === 0) return 0;
    return totalRevenue(validSales) / validSales.length;
}

// Group sales by region or product
export function salesBy(
    sales: Sale[],
    field: 'region' | 'product',
): Record<string, number> {
    const totals: Record<string, number> = {};
    for (const sale of sales) {
        if (!Number.isFinite(sale.revenue)) continue;

        const key = sale[field].trim();
        if (!key) continue;

        totals[key] = (totals[key] ?? 0) + sale.revenue;
    }
    return totals;
}

export function topEntry(totals: Record<string, number>): [string, number] | null {
    let best: [string, number] | null = null;
    for (const [name, value] of Object.entries(totals)) {
        if (!best || value > best[1]) best = [name, value];
    }
    return best;
}

export function monthlyRevenue(sales: Sale[]): Record<string, number> {
    const totals: Record<string, number> = {};
    for (const sale of sales) {
        if (!Number.isFinite(sale.revenue)) continue;

        const month = sale.date.trim().slice(0, 7);
        if (!/^\d{4}-\d{2}$/.test(month)) continue;

        totals[month] = (totals[month] ?? 0) + sale.revenue;
    }
    return totals;
}

export function percentageChange(oldValue: number, newValue: number): number {
    if (oldValue === 0) return 0;
    return ((newValue - oldValue) / oldValue) * 100;
}




