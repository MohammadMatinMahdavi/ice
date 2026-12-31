import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Persian digits with at least two characters, e.g. 3 -> ۰۳ */
export function padFa(value: number) {
  return value.toLocaleString("fa-IR", { minimumIntegerDigits: 2, useGrouping: false });
}

export function faNumber(value: number) {
  return value.toLocaleString("fa-IR");
}
