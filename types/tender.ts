export type Language = "ar" | "en";


export interface LocalizedString {
    ar:string;
    en:string;
}

export type TenderCategory =  "it" | "construction" | "healthcare" |"consulting" | "maintenance" | "supplies";

 export type TenderStatus = "open" | "closing_soon" | "closed" | "awarded";

 export type TenderRegion = "riyadh" | "makkah" | "eastern" | "madinah" | "qassim" | "asir";

export interface Tender {
    id: string;
    title: LocalizedString;
    agency: LocalizedString;
    description: LocalizedString;
    category: TenderCategory;
    region: TenderRegion;
    status: TenderStatus;
    publishedAt: string;
    deadline: string;
    estimatedValue: number;
    currency : string;
}