import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ArtworkDescription } from '@/types/artwork';
import { logOut } from '../auth/authThunks';

const initialState: ArtworkDescription = {
  prompt: '',
  style: 'oilPainting',
  avatarId: null,
};

const artworkDraftSlice = createSlice({
  name: 'artworkDraft',
  initialState,
  reducers: {
    changeDraft: (
      state,
      action: PayloadAction<Partial<ArtworkDescription>>,
    ) => ({ ...state, ...action.payload }),

    clearDraft: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(logOut.fulfilled, () => initialState);
  },
});

export const { changeDraft, clearDraft } = artworkDraftSlice.actions;
export default artworkDraftSlice.reducer;
