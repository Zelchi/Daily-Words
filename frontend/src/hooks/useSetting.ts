import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingState = {
    darkMode: boolean;
    setDarkMode: (darkMode: boolean) => void;
    toggleDarkMode: () => void;
    getDarkMode: () => boolean;
}

const useSettings = create<SettingState>()(
    persist(
        (set, get) => ({
            darkMode: false,
            setDarkMode: (darkMode: boolean) => set({ darkMode }),
            toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
            getDarkMode: () => get().darkMode,
        }),
        {
            name: "daily-words-settings",
        }
    )
)

export { useSettings }