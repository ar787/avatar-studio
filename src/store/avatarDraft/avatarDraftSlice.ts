import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AvatarDescription } from '@/types/avatar';
import { logOut } from '../auth/authThunks';

const initialState: AvatarDescription = {
  prompt: '',
  style: 'oilPainting',
};

const avatarDraftSlice = createSlice({
  name: 'avatarDraft',
  initialState,
  reducers: {
    changeAvatarDraft: (
      state,
      action: PayloadAction<Partial<AvatarDescription>>,
    ) => ({ ...state, ...action.payload }),
  },
  extraReducers: (builder) => {
    builder.addCase(logOut.fulfilled, () => initialState);
  },
});

export const { changeAvatarDraft } = avatarDraftSlice.actions;
export default avatarDraftSlice.reducer;
