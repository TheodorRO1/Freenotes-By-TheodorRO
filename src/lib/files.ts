import {
  exists,
  mkdir,
  readTextFile,
  rename,
  writeTextFile,
} from '@tauri-apps/plugin-fs';
import { join, localDataDir } from '@tauri-apps/api/path';

const APP_NAME = 'Freenotes';
const VAULT_FILE = 'vault.json';
const CONFIG_FILE = 'config.json';
const FORMAT_VERSION = 1;
const LS_VAULT = 'fren:vault';
const LS_CONFIG = 'fren:config';

export interface VaultMeta {
  formatVersion: number;
  vaultId: string;
}

export interface RawConfig {
  formatVersion?: number;
  syncPaused?: boolean;
  wifiOnly?: boolean;
  theme?: 'light' | 'dark';
  updatedAt?: string;
  [key: string]: unknown;
}

export function isTauriAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    '__TAURI_INTERNALS__' in window
  );
}

async function appDir(): Promise<string> {
  if (!isTauriAvailable()) {
    return '';
  }
  const base = await localDataDir(); // %LOCALAPPDATA% on Windows
  return await join(base, APP_NAME);
}

async function vaultDir(): Promise<string> {
  return await join(await appDir(), 'vault');
}

export async function ensureVault(): Promise<void> {
  if (!isTauriAvailable()) {
    const stored = localStorage.getItem(LS_VAULT);
    if (!stored) {
      localStorage.setItem(
        LS_VAULT,
        JSON.stringify({
          formatVersion: FORMAT_VERSION,
          vaultId: crypto.randomUUID(),
        }),
      );
    }
    return;
  }

  const root = await appDir();
  const vault = await vaultDir();
  await mkdir(root, { recursive: true });
  await mkdir(await join(vault, 'assets'), { recursive: true });
  await mkdir(await join(vault, 'trash'), { recursive: true });
  await mkdir(await join(root, 'backups'), { recursive: true });
  await mkdir(await join(root, 'index'), { recursive: true });

  const metaPath = await join(vault, VAULT_FILE);
  if (!(await exists(metaPath))) {
    const meta: VaultMeta = {
      formatVersion: FORMAT_VERSION,
      vaultId: crypto.randomUUID(),
    };
    await writeTextFile(metaPath, JSON.stringify(meta, null, 2));
  }
}

export async function readConfig(): Promise<RawConfig> {
  if (!isTauriAvailable()) {
    try {
      const raw = localStorage.getItem(LS_CONFIG);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      console.error('readConfig error:', error);
      return {};
    }
  }

  const path = await join(await appDir(), CONFIG_FILE);
  if (!(await exists(path))) {
    return {};
  }
  const text = await readTextFile(path);
  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('readConfig parse error:', error);
    return {};
  }
}

export async function writeConfig(partial: Partial<RawConfig>): Promise<void> {
  if (!isTauriAvailable()) {
    const existing = (await readConfig()) as RawConfig;
    const next: RawConfig = {
      ...existing,
      ...partial,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(LS_CONFIG, JSON.stringify(next));
    return;
  }

  const existing = (await readConfig()) as RawConfig;
  const next: RawConfig = {
    ...existing,
    ...partial,
    updatedAt: new Date().toISOString(),
  };
  await writeJsonAtomic(await join(await appDir(), CONFIG_FILE), next);
}

async function writeJsonAtomic(filePath: string, value: unknown): Promise<void> {
  const text = JSON.stringify(value, null, 2);
  const tempPath = `${filePath}.tmp.${crypto.randomUUID()}`;
  await writeTextFile(tempPath, text);
  await rename(tempPath, filePath);
}
