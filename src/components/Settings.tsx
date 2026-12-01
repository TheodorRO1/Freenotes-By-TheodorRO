import { useAppStore } from '../store';
import { isTauriAvailable } from '../lib/files';

export function Settings({ onClose }: { onClose: () => void }): JSX.Element {
  const { syncPaused, wifiOnly, theme, error, setSyncPaused, setWifiOnly, setTheme } =
    useAppStore();

  return (
    <section className="settings" aria-label="Settings">
      <header className="settings-header">
        <h2>Settings</h2>
        <button className="close" aria-label="Close settings" onClick={onClose}>
          &times;
        </button>
      </header>
      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
        </div>
      )}
      <div className="settings-body">
        <div className="toggle">
          <input
            type="checkbox"
            checked={syncPaused}
            onChange={(e) => {
              setSyncPaused(e.target.checked);
              void useAppStore.getState().saveSettings();
            }}
          />
          <label>Sync paused</label>
        </div>
        <div className="toggle">
          <input
            type="checkbox"
            checked={wifiOnly}
            onChange={(e) => {
              setWifiOnly(e.target.checked);
              void useAppStore.getState().saveSettings();
            }}
          />
          <label>Wi-Fi only</label>
        </div>
        <div className="toggle">
          <input
            type="checkbox"
            checked={theme === 'dark'}
            onChange={(e) => {
              setTheme(e.target.checked ? 'dark' : 'light');
              void useAppStore.getState().saveSettings();
            }}
          />
          <label>Dark mode</label>
        </div>
        <div className="about">
          <div className="brand">Freenotes by TheodorRO</div>
          <div className="tagline">Local-first notes. Your files, your format.</div>
          <div className="storage-label">
            Storage: {'__TAURI_INTERNALS__' in window ? 'disk' : 'localStorage'}
          </div>
        </div>
      </div>
    </section>
  );
}
