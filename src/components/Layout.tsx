import { useEffect, useState } from 'react';
import { useAppStore } from '../store';
import { Sidebar } from './Sidebar';
import { PageList } from './PageList';
import { PageView } from './PageView';
import { Settings } from './Settings';

export function Layout(): JSX.Element {
  const [initialized, setInitialized] = useState(false);
  const settingsOpen = useAppStore((state) => state.settingsOpen);
  const toggleSettings = useAppStore((state) => state.toggleSettings);

  useEffect(() => {
    void useAppStore.getState().loadSettings().then(() => setInitialized(true));
  }, []);

  if (!initialized) {
    return (
      <div className="shell">
        <header className="header">
          <h1>Freenotes</h1>
        </header>
        <div className="main">
          <div className="pane sidebar" />
          <div className="pane middle" />
          <div className="pane right" />
        </div>
      </div>
    );
  }

  return (
    <div className="shell">
      <header className="header">
        <h1>Freenotes</h1>
        <button className="gear" aria-label="Settings" onClick={toggleSettings}>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-0.9a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h0.9a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v0.9a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-0.9a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </header>
      <div className="main">
        <Sidebar />
        <PageList />
        <PageView />
      </div>
      {settingsOpen && (
        <>
          <div className="settings-backdrop" onClick={toggleSettings} />
          <Settings onClose={toggleSettings} />
        </>
      )}
    </div>
  );
}
