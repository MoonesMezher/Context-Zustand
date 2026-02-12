import { create } from "zustand"
import { persist } from "zustand/middleware"

const useTheme = create(
    persist(
        (set) => ({
            // get
            theme: "Light",
            // set
            setTheme: () => set({ theme: "Dark" }),
            toggleTheme: () => set((state) => ({ theme: state.theme === "Light"? "Dark": "Light" })),
            customTheme: (val) => set({ theme: val })
        }),
        {
            name: "zustand-theme"
        }
    )
);

export default useTheme