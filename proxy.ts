import { type NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/server/user";

export default async function proxy(
	request: NextRequest,
	_response: NextResponse,
) {
	const authUser = await getAuthUser();

	if (!authUser) {
		if (!request.nextUrl.pathname.startsWith("/auth")) {
			return NextResponse.rewrite(new URL("/auth/login", request.url));
		}
	}
}

export const config = {
	matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
