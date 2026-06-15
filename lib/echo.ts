import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { apiClient } from "@/lib/axios";

declare global {
	interface Window {
		Pusher: typeof Pusher;
	}
}

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

let echoInstance: Echo<any> | null = null;

export function getEchoInstance(): Echo<any> {
	if (echoInstance) {
		return echoInstance;
	}

	if (typeof window !== "undefined") {
		window.Pusher = Pusher;
	}

	echoInstance = new Echo({
		broadcaster: "pusher",
		key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
		cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER!,
		forceTLS: process.env.NEXT_PUBLIC_PUSHER_SCHEME === "https",
		authorizer: (channel: any, _options: any) => {
			return {
				authorize: (
					socketId: string,
					callback: (auth: any, data: any) => void,
				) => {
					apiClient
						.post(`${baseURL}/api/ws-auth`, {
							socket_id: socketId,
							channel_name: channel.name,
						})
						.then((response) => {
							console.log(
								"Channel authorization successful for",
								channel.name,
							);
							callback(false, response.data);
						})
						.catch((error) => {
							console.error(
								"Channel authorization failed:",
								error,
							);
							callback(true, error);
						});
				},
			};
		},
	});

	return echoInstance;
}

const echo = {
	get instance() {
		if (typeof window === "undefined") {
			return null;
		}
		return getEchoInstance();
	},
	private(channel: string) {
		return this.instance?.private(channel);
	},
	leave(channel: string) {
		return this.instance?.leave(channel);
	},
};

export default echo;
