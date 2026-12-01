import { exists, mkdir, readTextFile, rename, writeTextFile, } from '@tauri-apps/plugin-fs';
import { join, localDataDir } from '@tauri-apps/api/path';
const APP_NAME = 'Freenotes';
const VAULT_FILE = 'vault.json';
const CONFIG_FILE = 'config.json';
const FORMAT_VERSION = 1;
const LS_VAULT = 'fren:vault';
const LS_CONFIG = 'fren:config';
export function isTauriAvailable() {
    return (typeof window !== 'undefined' &&
        !!window.__TAURI__);
}
async function appDir() {
    if (!isTauriAvailable()) {
        return '';
    }
    const base = await localDataDir(); // %LOCALAPPDATA% on Windows
    return await join(base, APP_NAME);
}
async function vaultDir() {
    return await join(await appDir(), 'vault');
}
export async function ensureVault() {
    if (!isTauriAvailable()) {
        const stored = localStorage.getItem(LS_VAULT);
        if (!stored) {
            localStorage.setItem(LS_VAULT, JSON.stringify({
                formatVersion: FORMAT_VERSION,
                vaultId: crypto.randomUUID(),
            }));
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
        const meta = {
            formatVersion: FORMAT_VERSION,
            vaultId: crypto.randomUUID(),
        };
        await writeTextFile(metaPath, JSON.stringify(meta, null, 2));
    }
}
export async function readConfig() {
    if (!isTauriAvailable()) {
        try {
            const raw = localStorage.getItem(LS_CONFIG);
            return raw ? JSON.parse(raw) : {};
        }
        catch {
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
    }
    catch {
        return {};
    }
}
export async function writeConfig(partial) {
    if (!isTauriAvailable()) {
        const existing = (await readConfig());
        const next = {
            ...existing,
            ...partial,
            updatedAt: new Date().toISOString(),
        };
        localStorage.setItem(LS_CONFIG, JSON.stringify(next));
        return;
    }
    const existing = (await readConfig());
    const next = {
        ...existing,
        ...partial,
        updatedAt: new Date().toISOString(),
    };
    await writeJsonAtomic(await join(await appDir(), CONFIG_FILE), next);
}
async function writeJsonAtomic(filePath, value) {
    const text = JSON.stringify(value, null, 2);
    const tempPath = `${filePath}.tmp.${crypto.randomUUID()}`;
    await writeTextFile(tempPath, text);
    await rename(tempPath, filePath);
}
