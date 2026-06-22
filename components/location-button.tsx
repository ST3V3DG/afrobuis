"use client";

import { MapPin } from "lucide-react";
import { type Dispatch, type SetStateAction, useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";

const russianLocations = [
	{ key: "moscow, russia", label: "Moscow" },
	{ key: "saint petersburg, russia", label: "Saint Petersburg" },
	{ key: "novosibirsk, russia", label: "Novosibirsk" },
	{ key: "yekaterinburg, russia", label: "Yekaterinburg" },
	{ key: "kazan, russia", label: "Kazan" },
	{ key: "nizhny novgorod, russia", label: "Nizhny Novgorod" },
	{ key: "chelyabinsk, russia", label: "Chelyabinsk" },
	{ key: "krasnoyarsk, russia", label: "Krasnoyarsk" },
	{ key: "samara, russia", label: "Samara" },
	{ key: "ufa, russia", label: "Ufa" },
	{ key: "rostov on don, russia", label: "Rostov-on-Don" },
	{ key: "omsk, russia", label: "Omsk" },
	{ key: "krasnodar, russia", label: "Krasnodar" },
	{ key: "voronezh, russia", label: "Voronezh" },
	{ key: "perm, russia", label: "Perm" },
	{ key: "volgograd, russia", label: "Volgograd" },
	{ key: "vladivostok, russia", label: "Vladivostok" },
	{ key: "sochi, russia", label: "Sochi" },
];

export function LocationButton({
	setLocation,
}: {
	setLocation: Dispatch<SetStateAction<string>>;
}) {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	function handleLocationSelection(value: string) {
		setIsOpen(!isOpen);
		setLocation(value);
	}
	return (
		<DrawerDialog
			isOpen={isOpen}
			onOpenChange={() => setIsOpen(!isOpen)}
			buttonText={<MapPin className="size-5" aria-hidden="true" />}
			buttonClasses="rounded-full size-10 cursor-pointer opacity-60"
			title="Choose a location"
			buttonVariant="ghost"
			buttonSize="sm"
		>
			<Command className="rounded-lg">
				<CommandInput placeholder="Type a command or search..." />
				<CommandList>
					<CommandEmpty>No results found.</CommandEmpty>
					<CommandGroup heading="Russian">
						{russianLocations.map((location) => {
							return (
								<CommandItem
									key={location.key}
									value={location.key}
									className="rounded-lg cursor-pointer"
									onSelect={handleLocationSelection}
								>
									{location.label}
								</CommandItem>
							);
						})}
					</CommandGroup>
				</CommandList>
			</Command>
		</DrawerDialog>
	);
}
