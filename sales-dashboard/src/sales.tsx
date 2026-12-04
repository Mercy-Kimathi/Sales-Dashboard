import Papa from "papaparse";
 
export type Sale ={
    date: string;
    region: string;
    product: string;
    revenue: number;
}

export async function loadSales(): Promise<Sale[]>{
    const response = await fetch("/sales.csv");
    if (!response.ok) {
        throw new Error(`Unable to load sales: ${response.status} ${response.statusText}`);
    }

    const text= await response.text();

    const results=Papa.parse<Record<string, string>>(text,{
        header: true,
        skipEmptyLines: true,
    });
        return results.data
        .map((row)=>({
            date: row.date?.trim() ?? '',
            region: row.region?.trim() ?? '',
            product: row.product?.trim() ?? '',
            revenue: Number(row.revenue?.trim())
        }))
    .filter((Sale)=>!isNaN(Sale.revenue))
}
