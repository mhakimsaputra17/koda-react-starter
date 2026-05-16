import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Gabungkan class Tailwind dengan aman. Memadukan `clsx` (conditional class)
 * dengan `tailwind-merge` (resolve utility yang konflik, misal `p-2 p-4` -> `p-4`).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
