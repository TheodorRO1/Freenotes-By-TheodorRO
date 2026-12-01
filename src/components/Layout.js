import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useAppStore } from '../store';
import { Sidebar } from './Sidebar';
import { PageList } from './PageList';
import { PageView } from './PageView';
import { Settings } from './Settings';
export function Layout() {
    const [initialized, setInitialized] = useState(false);
    const settingsOpen = useAppStore((state) => state.settingsOpen);
    const toggleSettings = useAppStore((state) => state.toggleSettings);
    useEffect(() => {
        void useAppStore.getState().loadSettings().then(() => setInitialized(true));
    }, []);
    if (!initialized) {
        return (_jsxs("div", { className: "shell", children: [_jsx("header", { className: "header", children: _jsx("h1", { children: "Freenotes" }) }), _jsxs("div", { className: "main", children: [_jsx("div", { className: "pane sidebar" }), _jsx("div", { className: "pane middle" }), _jsx("div", { className: "pane right" })] })] }));
    }
    return (_jsxs("div", { className: "shell", children: [_jsxs("header", { className: "header", children: [_jsx("h1", { children: "Freenotes" }), _jsx("button", { className: "gear", "aria-label": "Settings", onClick: toggleSettings, children: _jsxs("svg", { viewBox: "0 0 24 24", children: [_jsx("circle", { cx: "12", cy: "12", r: "3" }), _jsx("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-0.9a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h0.9a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v0.9a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-0.9a1.65 1.65 0 0 0-1.51 1z" })] }) })] }), _jsxs("div", { className: "main", children: [_jsx(Sidebar, {}), _jsx(PageList, {}), _jsx(PageView, {})] }), settingsOpen && (_jsxs(_Fragment, { children: [_jsx("div", { className: "settings-backdrop", onClick: toggleSettings }), _jsx(Settings, { onClose: toggleSettings })] }))] }));
}
