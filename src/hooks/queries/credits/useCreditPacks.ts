import { useQuery } from '@tanstack/react-query';

import { getCreditPacks } from '@/services/creditStore';
import { queryKeys } from '../queryKeys';

export function useCreditPacks() {
  const {
    data: packs = [],
    isPending,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.creditPacks,
    queryFn: getCreditPacks,
  });

  return { packs, isLoading: isPending, error, refetch };
}
