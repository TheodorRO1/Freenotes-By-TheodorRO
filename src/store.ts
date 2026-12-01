import { create } from 'zustand';
import { ensureVault, readConfig, writeConfig } from './lib/files';

export interface AppSettings {
  syncPaused: boolean;
  wifiOnly: boolean;
  theme: 'light' | 'dark';
}

export interface AppStore extends AppSettings {
  initialized: boolean;
  settingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  toggleSettings: () => void;
  setSyncPaused: (value: boolean) => void;
  setWifiOnly: (value: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  loadSettings: () => Promise<void>;
  saveSettings: () => Promise<void>;
}

const defaultSettings: AppSettings = {
  syncPaused: false,
  wifiOnly: false,
  theme: 'light',
};

const defaultError: string | undefined = undefined;

export const useAppStore = create<AppStore & { error: string | undefined }>((set, get) => ({
  ...defaultSettings,
  error: defaultError,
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
    try {
      await ensureVault();
      const config = await readConfig();
      const settings: AppSettings = {
        syncPaused: config.syncPaused ?? defaultSettings.syncPaused,
        wifiOnly: config.wifiOnly ?? defaultSettings.wifiOnly,
        theme: (config.theme ?? defaultSettings.theme) as 'light' | 'dark',
      };
      set({ ...settings, initialized: true });
    } catch (error) {
      console.error('loadSettings error:', error);
      set({ error: error instanceof Error ? error.message : String(error) });
    }
    document.documentElement.classList.toggle('dark', get().theme === 'dark');
  },

  saveSettings: async () => {
    const { syncPaused, wifiOnly, theme } = get();
    await writeConfig({ syncPaused, wifiOnly, theme });
  },
}));
