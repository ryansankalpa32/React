import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AppThunk } from '../../store/store';

const pendingBookSlice = createSlice({
  name: 'pendingBook',
  initialState: { id: null as string | null },
  reducers: {
    rememberBook(state, action: PayloadAction<string>) {
      state.id = action.payload;
    },
    clearBook(state) {
      state.id = null;
    },
  },
});

export const { rememberBook } = pendingBookSlice.actions;
export const pendingBookReducer = pendingBookSlice.reducer;

export function takePendingBook(): AppThunk<string | null> {
  return (dispatch, getState) => {
    const { id } = getState().pendingBook;
    if (id) dispatch(pendingBookSlice.actions.clearBook());
    return id;
  };
}
