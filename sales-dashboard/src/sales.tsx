import Papa from "papaparse";
 
export type Sale ={
    date: string;
    region: string;
    product: string;
    revenue: number;
}

export async function loadSales(): Promise<Sale[]> {
    const response =await fetch("/sales.csv");
    const text = await response.text();

    const results=Papa.parse<Record<string,string>>(text, {
        header:true,
        skipEmptyLines: true,
    });


    return results.data
    .map((row)=>({
        date:row.date,
        region: row.region,
        product: row.product,
        revenue: Number(row.revenue),
    }))
    .filter((sale)=> !isNaN(sale.revenue));
};

