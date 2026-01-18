import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedPages = ['/cart', '/profile', '/wishlist'];
const authPages = ['/login', '/register'];

export default async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname, origin } = req.nextUrl;

  if (protectedPages.some(path => pathname.startsWith(path))) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', origin));
    }
  }

  if (authPages.some(path => pathname.startsWith(path))) {
    if (token) {
      return NextResponse.redirect(new URL('/', origin));
    }
  }

  return NextResponse.next();
}
