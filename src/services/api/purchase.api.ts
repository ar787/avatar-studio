import { tokenManager } from '@/utils/tokenManager';

export const claimPurchase = async (transactionId: string) => {
  const token = await tokenManager.getToken();
  const response = await fetch('/api/v1/purchases/sync', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ transactionId }),
  });

  if (!response.ok) {
    throw new Error('Failed to add the credits');
  }

  const result = await response.json();
  return result.data.credits as number;
};
