import { NextResponse } from "next/server";
import tenders  from "@/data/tenders.json";

export async function GET(){
    return NextResponse.json(tenders);
}