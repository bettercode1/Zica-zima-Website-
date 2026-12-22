import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const OPEN_CHATBOT_EVENT = 'zicazimapcmc:open-chatbot';

export async function fetchCmsItems<T>(collectionName: string): Promise<T[]> {
  try {
    const response = await fetch(`/api/website-cms/${collectionName}/`, {
      cache: 'no-store',
    });
    if (!response.ok) return [];
    const payload = (await response.json()) as { items?: T[] };
    return Array.isArray(payload.items) ? payload.items : [];
  } catch {
    return [];
  }
}
