import { OrderResponse } from "@/interFaces"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Extract user ID from token - using the user ID from the token payload
    // In a real app, you would decode the token to get the user ID
    const userId = "69482c0d658f1781c75a08d9" // This should come from the authenticated session
    
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
      headers: {
        token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDgyYzBkNjU4ZjE3ODFjNzVhMDhkOSIsIm5hbWUiOiJBbGkgTXNsYW0iLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NjM0NDc5NywiZXhwIjoxNzc0MTIwNzk3fQ.HANAkmoH20_wL0RmVcYMcsCkDdkgsvUnEuvsrc-pJNU`,
      },
    })
    
    if (!response.ok) {
      return NextResponse.json(
        { status: "error", message: "Failed to fetch orders" },
        { status: response.status }
      )
    }
    
    const data: OrderResponse = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in orders API route:", error)
    return NextResponse.json(
      { status: "error", message: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}
