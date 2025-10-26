import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from './server/user';

export async function middleware(request: NextRequest) {
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('returnTo', request.nextUrl.pathname);

  try {
    const data = await getAuthUser();

    if (data.id) {
      return NextResponse.next();
    }

  } catch (error) {
    console.error('Authentication error:', error);
  }

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/','/messages/:path*','/explore','/notifications','/bookmarks','/lists','/profile/:path*','/settings/:path*'],
};
