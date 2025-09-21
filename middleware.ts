import { NextResponse, NextRequest } from 'next/server';
// import { getAuthUser } from './server/user';
import { apiClient } from './lib/axios';
import { getCookie } from './lib/helpers';

export async function middleware(request: NextRequest) {
  try {
    // Get the auth token from cookies
    // const token = getCookie('token');

    // Make sure the token is included in the request
    // const response = await apiClient.get("/v1/auth/me", {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // });

    // console.log(response);

    // if (response.data.data.id) {
    //   console.log('User is authenticated:', response);      
      return NextResponse.next();
    // } else {
    //   console.log('User not authenticated');
    //   throw new Error('User not authenticated');
    // }

  } catch (error) {
    console.error('Authentication error:', error);
  }

  // If we get here, either there was an error or user is not authenticated
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('returnTo', request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/','/messages/:path*','/explore','/notifications','/bookmarks','/lists','/profile/:path*','/settings/:path*'],
};
