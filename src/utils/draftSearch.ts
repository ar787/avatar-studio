import { AVATAR_STYLES } from '@/components/AvatarCreation/styles';
import type { AvatarDescription } from '@/types/avatar';

export const validateDraftSearch = ({
  prompt,
  style,
}: Record<string, unknown>): Partial<AvatarDescription> => {
  const knownStyle = AVATAR_STYLES.find(({ value }) => value === style)?.value;
  return {
    ...(typeof prompt === 'string' && prompt && { prompt }),
    ...(knownStyle && { style: knownStyle }),
  };
};
