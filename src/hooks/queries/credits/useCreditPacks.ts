import { useQuery } from '@tanstack/react-query';

import { getCreditPacks } from '@/services/creditStore';
import {
  selectAuthUser,
  selectIsInitialLoading,
} from '@/store/auth/authSelectors';
import { useAppSelector } from '@/store/hooks';
import { queryKeys } from '../queryKeys';

export function useCreditPacks() {
  const userId = useAppSelector(selectAuthUser)?.uid;
  const isInitialLoading = useAppSelector(selectIsInitialLoading);

  const {
    data: packs = [],
    isPending,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.creditPacks(userId),
    queryFn: () => getCreditPacks(userId),
    enabled: !isInitialLoading,
  });

  return { packs, isLoading: isPending, error, refetch };
}
