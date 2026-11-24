import type { Quest } from './components/data';

const API_URL = 'http://localhost:1000';
const IMAGES_URL = 'https://raw.githubusercontent.com/Natka2091/quest-images/main';

export function getImageUrl(fileName: string): string {
  return `${IMAGES_URL}/${fileName}`;
}

export async function getAllQuests(): Promise<Quest[]> {
  const response = await fetch(`${API_URL}/quests`);
  if (!response.ok) {
    throw new Error('Failed to load quests');
  }
  return response.json();
}

export async function getQuestBySlug(slug: string): Promise<Quest> {
  const response = await fetch(`${API_URL}/quests/${slug}`);
  if (!response.ok) {
    throw new Error('Quest not found');
  }
  return response.json();
}

export async function createOrder(orderData: {
  questSlug: string;
  name: string;
  phone: string;
  participants: number;
  agreement: boolean;
}) {
  const response = await fetch(`${API_URL}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Error while booking');
  }

  return result;
}