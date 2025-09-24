import { NextRequest, NextResponse } from 'next/server';
import { apiClient } from './lib/axios';
import { getAuthUser } from './server/user';
import { getCookie } from './lib/helpers';

export async function middleware(request: NextRequest) {
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('returnTo', request.nextUrl.pathname);

  try {
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.redirect(loginUrl);
    }
    const data = await getAuthUser(token);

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
