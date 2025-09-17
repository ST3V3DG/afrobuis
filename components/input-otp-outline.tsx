// import { useId } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function InputOTPOutlined({
  id,
  name,
  value,
  onChange,
  onBlur,
  className,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: any;
  className?: string;
}) {
  return (
    <div className="space-y-4">
      <Label htmlFor={id}>Enter the code here</Label>
      <InputOTP
        id={id}
        name={name}
        maxLength={6}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      >
        <InputOTPGroup
          className={cn(
            "gap-2 *:data-[slot=input-otp-slot]:rounded-xs *:data-[slot=input-otp-slot]:border mx-auto",
            className
          )}
        >
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSeparator className="opacity-80" />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSeparator className="opacity-80" />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}
