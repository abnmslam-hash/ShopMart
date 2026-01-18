import { OrderResponse } from "@/interFaces"
import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params
    console.log("Fetching orders for userId:", userId)
    
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
      headers: {
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDgyYzBkNjU4ZjE3ODFjNzVhMDhkOSIsIm5hbWUiOiJBbGkgTXNsYW0iLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NjM0NDc5NywiZXhwIjoxNzc0MTIwNzk3fQ.HANAkmoH20_wL0RmVcYMcsCkDdkgsvUnEuvsrc-pJNU`,
      },
    })
    
    console.log("API Response status:", response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error("API Error:", errorText)
      return NextResponse.json(
        { status: "error", message: "Failed to fetch orders", error: errorText },
        { status: response.status }
      )
    }
    
    const data = await response.json()
    console.log("API Response data:", JSON.stringify(data, null, 2))
    
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in orders API route:", error)
    return NextResponse.json(
      { status: "error", message: "Failed to fetch orders", error: String(error) },
      { status: 500 }
    )
  }
}
