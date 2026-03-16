import { useEffect } from "react";
import { useSettings } from "./useSetting";

export const useTheme = () => {
    const darkMode = useSettings((state) => state.darkMode);
    const setDarkMode = useSettings((state) => state.setDarkMode);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const storageKey = "daily-words-settings";
        const hasSavedPreference = localStorage.getItem(storageKey) !== null;
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        if (!hasSavedPreference) {
            setDarkMode(mediaQuery.matches);
        }

        const onChange = (event: MediaQueryListEvent) => {
            if (!hasSavedPreference) {
                setDarkMode(event.matches);
            }
        };

        mediaQuery.addEventListener("change", onChange);
        return () => mediaQuery.removeEventListener("change", onChange);
    }, [setDarkMode]);

    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.setAttribute("data-theme", "dark");
        } else {
            root.removeAttribute("data-theme");
        }
    }, [darkMode]);
};