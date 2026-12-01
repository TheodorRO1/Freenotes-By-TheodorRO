import { create } from 'zustand';
import { ensureVault, readConfig, writeConfig } from './lib/files';
const defaultSettings = {
    syncPaused: false,
    wifiOnly: false,
    theme: 'light',
};
export const useAppStore = create((set, get) => ({
    ...defaultSettings,
    initialized: false,
    settingsOpen: false,
    openSettings: () => set({ settingsOpen: true }),
    closeSettings: () => set({ settingsOpen: false }),
    toggleSettings: () => set((state) => ({ settingsOpen: !state.settingsOpen })),
    setSyncPaused: (value) => set({ syncPaused: value }),
    setWifiOnly: (value) => set({ wifiOnly: value }),
    setTheme: (theme) => {
        set({ theme });
        document.documentElement.classList.toggle('dark', theme === 'dark');
    },
    loadSettings: async () => {
        await ensureVault();
        const config = await readConfig();
        const settings = {
            syncPaused: config.syncPaused ?? defaultSettings.syncPaused,
            wifiOnly: config.wifiOnly ?? defaultSettings.wifiOnly,
            theme: (config.theme ?? defaultSettings.theme),
        };
        set({ ...settings, initialized: true });
        document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    },
    saveSettings: async () => {
        const { syncPaused, wifiOnly, theme } = get();
        await writeConfig({ syncPaused, wifiOnly, theme });
    },
}));
