"use client";
import { MapPin } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

const cameroonLocations = [
  {
    key: "douala",
    label: "Douala",
  },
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
      buttonClasses="rounded-xs cursor-pointer opacity-60"
      title="Choose a location"
      buttonVariant="ghost"
      buttonSize="sm"
    >
      <Command className="max-w-sm rounded-xs">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Russia">
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Cameroon">
            {cameroonLocations.map((location) => {
              return (
                <CommandItem
                  key={location.key}
                  value={location.key}
                  className="rounded-xs cursor-pointer"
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
