import { queryOptions, useQuery } from '@tanstack/react-query';
import { getAvatars } from '@/services/api/avatar.api';
import { queryKeys } from '../queryKeys';

export const avatarsQuery = queryOptions({
  queryKey: queryKeys.avatars(),
  queryFn: getAvatars,
});

export function useAvatars() {
  const {
    data: avatars = [],
    isLoading,
    error,
    refetch,
  } = useQuery(avatarsQuery);
  return { avatars, isLoading, error, refetch };
}
