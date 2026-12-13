import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';
type ThemeState = { mode: ThemeMode; status: 'initial' | 'loading' | 'ready'; saveFailed: boolean };

const initialState: ThemeState = { mode: 'light', status: 'initial', saveFailed: false };

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    loading(state) { state.status = 'loading'; },
    restored(state, { payload }: PayloadAction<ThemeMode>) {
      if (state.status !== 'loading') return;
      state.status = 'ready';
      state.mode = payload;
    },
    selected(state, { payload }: PayloadAction<ThemeMode>) {
      state.status = 'ready';
      state.mode = payload;
    },
    saveResult(state, { payload }: PayloadAction<boolean>) { state.saveFailed = payload; },
  },
});

export const themeActions = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
