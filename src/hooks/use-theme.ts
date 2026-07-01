import { useAppDispatch, useAppSelector } from "@/store/store";
import { toggleTheme, selectThemeMode } from "@/features/theme/themeSlice";

export function useTheme() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);

  return {
    mode,
    toggle: () => dispatch(toggleTheme()),
  };
}
