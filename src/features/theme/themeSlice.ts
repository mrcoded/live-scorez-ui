import { createSlice } from "@reduxjs/toolkit";
import { storage } from "@/utils/storage";
import type { RootState } from "@/store/store";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "theme-mode";

function getInitialTheme(): ThemeMode {
  const stored = storage.get(STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(mode);
}

const initialState = { mode: getInitialTheme() };
applyTheme(initialState.mode);

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      applyTheme(state.mode);
      storage.set(STORAGE_KEY, state.mode);
    },
    setTheme: (state, action: { payload: ThemeMode }) => {
      state.mode = action.payload;
      applyTheme(state.mode);
      storage.set(STORAGE_KEY, state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
export const selectThemeMode = (state: RootState) => state.theme.mode;
