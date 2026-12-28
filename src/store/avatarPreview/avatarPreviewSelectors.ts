import type { RootState } from '@/store';

export const selectPreviewPlatform = (state: RootState) =>
  state.avatarPreview.platform;

export const selectPreviewSurface = (state: RootState) =>
  state.avatarPreview.surface;
