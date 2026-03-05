import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/axios";

const apiBaseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function POST(request: NextRequest) {
	const cookieStore = await cookies();
	const token = cookieStore.get("token")?.value;

	if (!token) {
		return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await request.json();

		console.log("WebSocket auth proxy request:", body);

		const response = await apiClient.post(
			`${apiBaseURL}/broadcasting/auth`,
			body,
			{
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
			},
		);

		return NextResponse.json(response.data, { status: response.status });
	} catch (error: any) {
		console.error("WebSocket auth proxy error:", error);
		if (error.response) {
			return NextResponse.json(error.response.data, {
				status: error.response.status,
			});
		}
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}
