import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const baseStorageUrl = process.env.NEXT_PUBLIC_BASE_STORAGE_URL;
export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const moneyFormatter = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const navLinks = [
  {
    name: "Homepage",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Our Menus",
    href: "/menus",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];
