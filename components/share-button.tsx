import { Button } from "./ui/button";
import { Share } from "lucide-react";

export default function ShareButton() {

  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 cursor-pointer"
    >
      <Share className="size-5" />
    </Button>
  );
}
