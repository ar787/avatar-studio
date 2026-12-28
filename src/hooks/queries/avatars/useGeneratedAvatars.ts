import { useQuery } from '@tanstack/react-query';
import { getGeneratedAvatars } from '@/services/api/avatar.api';
import { queryKeys } from '../queryKeys';

export function useGeneratedAvatars({ enabled = true } = {}) {
  const {
    data: generatedAvatars = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.generatedAvatars(),
    queryFn: getGeneratedAvatars,
    enabled,
  });
  return { generatedAvatars, isLoading, error, refetch };
}
