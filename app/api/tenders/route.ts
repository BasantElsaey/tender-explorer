import { NextResponse } from "next/server";
import tenders from "@/data/tenders.json";

export function GET() {
  return NextResponse.json(tenders);
}
