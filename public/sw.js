// public/sw.js

self.addEventListener("push", (event) => {
	console.log("[Service Worker] Push Received.");

	// Les données de la notification sont envoyées en JSON par le backend
	const pushData = event.data.json();
	console.log("[Service Worker] Push data:", pushData);

	const title = pushData.title || "Nouvelle Notification";
	const options = {
		body: pushData.body || "Vous avez reçu une nouvelle notification.",
		icon: pushData.icon || "/apple-icon.png", // Icône par défaut
		badge: pushData.badge || "/favicon.ico", // Petite icône (Android)
		data: {
			url: pushData.url || "/", // URL à ouvrir au clic
		},
	};

	event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
	console.log("[Service Worker] Notification click Received.");

	event.notification.close();

	const urlToOpen = event.notification.data.url || "/";

	event.waitUntil(
		clients.matchAll({ type: "window" }).then((clientList) => {
			for (const client of clientList) {
				if (client.url === urlToOpen && "focus" in client) {
					return client.focus();
				}
			}
			if (clients.openWindow) {
				return clients.openWindow(urlToOpen);
			}
		}),
	);
});
