import { CartResponse } from "@/interFaces"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");
    
    if (!token) {
        return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const respoense = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
            token: token
        }
    });
    
    const data: CartResponse = await respoense.json();
    return NextResponse.json(data);
}