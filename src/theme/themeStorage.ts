import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppThunk } from '../store/store';
import { themeActions } from './themeSlice';

const key = 'readlist.theme.v1';
let writes = Promise.resolve();

export function restoreTheme(): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    if (getState().theme.status !== 'initial') return;
    dispatch(themeActions.loading());
    try {
      const saved = await AsyncStorage.getItem(key);
      dispatch(themeActions.restored(saved === 'dark' ? 'dark' : 'light'));
    } catch {
      dispatch(themeActions.restored('light'));
    }
  };
}

export function saveTheme(): AppThunk {
  return (dispatch, getState) => {
    const { mode } = getState().theme;
    writes = writes.then(async () => {
      try {
        await AsyncStorage.setItem(key, mode);
        dispatch(themeActions.saveResult(false));
      } catch {
        dispatch(themeActions.saveResult(true));
      }
    });
  };
}

export function toggleTheme(): AppThunk {
  return (dispatch, getState) => {
    dispatch(themeActions.selected(getState().theme.mode === 'light' ? 'dark' : 'light'));
    dispatch(saveTheme());
  };
}
