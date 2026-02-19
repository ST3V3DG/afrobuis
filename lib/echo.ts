import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { apiClient } from "@/lib/axios";

// Déclare à TypeScript que l'objet window peut avoir une propriété Pusher
declare global {
	interface Window {
		Pusher: typeof Pusher;
	}
}

window.Pusher = Pusher;

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const echo = new Echo({
	broadcaster: "pusher",
	key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
	cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER!,
	forceTLS: process.env.NEXT_PUBLIC_PUSHER_SCHEME === "https",
	authorizer: (channel: any, options: any) => {
		return {
			authorize: (
				socketId: string,
				callback: (auth: any, data: any) => void,
			) => {
				apiClient
					.post(`${baseURL}/api/ws-auth`, {
						// Utilise le proxy local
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
						console.error("Channel authorization failed:", error);
						callback(true, error);
					});
			},
		};
	},
});

export default echo;
