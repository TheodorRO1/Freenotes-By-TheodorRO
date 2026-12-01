import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppStore } from '../store';
export function Settings({ onClose }) {
    const { syncPaused, wifiOnly, theme, setSyncPaused, setWifiOnly, setTheme } = useAppStore();
    return (_jsxs("section", { className: "settings", "aria-label": "Settings", children: [_jsxs("header", { className: "settings-header", children: [_jsx("h2", { children: "Settings" }), _jsx("button", { className: "close", "aria-label": "Close settings", onClick: onClose, children: "\u00D7" })] }), _jsxs("div", { className: "settings-body", children: [_jsxs("div", { className: "toggle", children: [_jsx("input", { type: "checkbox", checked: syncPaused, onChange: (e) => {
                                    setSyncPaused(e.target.checked);
                                    void useAppStore.getState().saveSettings();
                                } }), _jsx("label", { children: "Sync paused" })] }), _jsxs("div", { className: "toggle", children: [_jsx("input", { type: "checkbox", checked: wifiOnly, onChange: (e) => {
                                    setWifiOnly(e.target.checked);
                                    void useAppStore.getState().saveSettings();
                                } }), _jsx("label", { children: "Wi-Fi only" })] }), _jsxs("div", { className: "toggle", children: [_jsx("input", { type: "checkbox", checked: theme === 'dark', onChange: (e) => {
                                    setTheme(e.target.checked ? 'dark' : 'light');
                                    void useAppStore.getState().saveSettings();
                                } }), _jsx("label", { children: "Dark mode" })] }), _jsxs("div", { className: "about", children: [_jsx("div", { className: "brand", children: "Freenotes by TheodorRO" }), _jsx("div", { className: "tagline", children: "Local-first notes. Your files, your format." })] })] })] }));
}
