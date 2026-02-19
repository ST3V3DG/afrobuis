import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!baseURL) {
	// Fail fast in development to avoid accidental calls to the current origin (e.g., localhost)
	if (process.env.NODE_ENV !== "production") {
		throw new Error(
			"Missing NEXT_PUBLIC_API_BASE_URL. Define it in your environment (e.g., .env.local) to point axios to the remote API.",
		);
	}
	// In production, still warn to aid debugging if the var is not set at build/runtime
	// Note: Without a baseURL, axios will use relative URLs and target the current origin.
	// eslint-disable-next-line no-console
	console.warn(
		"NEXT_PUBLIC_API_BASE_URL is not defined; axios will use relative URLs against the current origin.",
	);
}

export const apiClient = axios.create({
	baseURL,
	headers: {
		"X-Requested-With": "XMLHttpRequest",
	},
	withCredentials: true,
	withXSRFToken: true,
});
