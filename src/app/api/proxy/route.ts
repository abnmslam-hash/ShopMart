import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const endpoint = searchParams.get('endpoint')
  
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint parameter is required' },
      { status: 400 }
    )
  }

  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || 
                  request.headers.get('token')

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 401 }
      )
    }

    const url = `https://ecommerce.routemisr.com/api/v1/${endpoint}`
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'token': token,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: 'Proxy request failed', details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed', details: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const endpoint = searchParams.get('endpoint')
  
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint parameter is required' },
      { status: 400 }
    )
  }

  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || 
                  request.headers.get('token')

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const url = `https://ecommerce.routemisr.com/api/v1/${endpoint}`
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'token': token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: 'Proxy request failed', details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed', details: String(error) },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const endpoint = searchParams.get('endpoint')
  
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint parameter is required' },
      { status: 400 }
    )
  }

  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || 
                  request.headers.get('token')

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const url = `https://ecommerce.routemisr.com/api/v1/${endpoint}`
    
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'token': token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: 'Proxy request failed', details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed', details: String(error) },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const endpoint = searchParams.get('endpoint')
  
  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint parameter is required' },
      { status: 400 }
    )
  }

  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || 
                  request.headers.get('token')

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 401 }
      )
    }

    const url = `https://ecommerce.routemisr.com/api/v1/${endpoint}`
    
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'token': token,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: 'Proxy request failed', details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json(
      { error: 'Proxy request failed', details: String(error) },
      { status: 500 }
    )
  }
}
