import type { Tender } from "@/types/tender";
export async function getTenders() : Promise<Tender[]> {
    const response = await fetch('/api/tenders');
    
    if(!response.ok) {
        throw new Error('Failed to fetch tenders');
    }

    return response.json();
}