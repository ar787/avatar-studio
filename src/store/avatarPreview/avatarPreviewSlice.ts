import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AvatarPlatform, PreviewSurface } from '@/types/avatarPreview';

interface AvatarPreviewState {
  platform: AvatarPlatform;
  surface: PreviewSurface;
}

const initialState: AvatarPreviewState = {
  platform: 'discord',
  surface: 'profile',
};

const avatarPreviewSlice = createSlice({
  name: 'avatarPreview',
  initialState,
  reducers: {
    selectPlatform: (state, action: PayloadAction<AvatarPlatform>) => {
      state.platform = action.payload;
    },

    selectSurface: (state, action: PayloadAction<PreviewSurface>) => {
      state.surface = action.payload;
    },
  },
});

export const { selectPlatform, selectSurface } = avatarPreviewSlice.actions;
export default avatarPreviewSlice.reducer;
