"use client";

import { Dropdown, type DropdownOption } from "./dropdown";
import { cn } from "@/lib/utils";

/**
 * Phone version of a row of filter chips: the same choices as a dropdown, so nothing scrolls sideways.
 * Put it next to the chip row, and give the chip row `hidden sm:flex`.
 */
export function ChipSelect({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  className?: string;
}) {
  return (
    <Dropdown
      label={label}
      value={value}
      onChange={onChange}
      options={options}
      menuWidth={320}
      className={cn("w-full sm:hidden", className)}
    />
  );
}
