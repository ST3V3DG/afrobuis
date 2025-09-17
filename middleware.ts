import { NextResponse, NextRequest } from 'next/server';
import { getAuthUser } from './server/user';

export async function middleware(request: NextRequest) {
  // try {
    // Get the auth token from cookies
    // const token = request.cookies.get('token')?.value;
    
    // if (!token) {
    //   throw new Error('No token found');
    // }

    // Make sure the token is included in the request
    // const response = await getAuthUser();

    // if (response.data.id) {
    //   console.log('User is authenticated:', response);      
      return NextResponse.next();
  //   } else {
  //     console.log('User not authenticated');
  //     throw new Error('User not authenticated');
  //   }

  // } catch (error) {
  //   console.error('Authentication error:', error);
  // }

  // If we get here, either there was an error or user is not authenticated
  // const loginUrl = new URL('/login', request.url);
  // loginUrl.searchParams.set('returnTo', request.nextUrl.pathname);
  // return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/','/messages/:path*','/explore','/notifications','/bookmarks','/lists','/profile/:path*','/settings/:path*'],
};
