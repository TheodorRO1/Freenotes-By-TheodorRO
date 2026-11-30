# Freenotes by TheodorRO: spec

## Goal
My own OneNote: notebooks, sections, pages, rich text, and Surface Pen ink.
Independent of Microsoft. Fast, low battery use. My files, my format.
Later: sync to my home server, and a phone app that reads the same files.

## Hierarchy
Notebook > Section > Page.

## Vault layout (local, in %LOCALAPPDATA%/Freenotes/vault)
vault.json                      { formatVersion, vaultId }
<notebookId>/notebook.json      { id, name, order, createdAt, updatedAt }
<notebookId>/<sectionId>/section.json   { id, name, order, color }
<notebookId>/<sectionId>/<pageId>.json  (page file, below)
assets/<sha256>.<ext>           images, audio, PDFs. Content-addressed so
                                duplicates are stored once and sync is cheap.
trash/                          deleted items, kept until emptied
Other app data: %LOCALAPPDATA%/Freenotes/{config.json, backups/, index/}

## Page file
{ formatVersion: 1, id, title, createdAt, updatedAt, rev,
  doc,          // TipTap JSON document (typed content)
  ink: { strokes: [ { id, tool, color, width, points: [[x,y,pressure,t],...] } ] },
  canvasBoxes: [], tags: [], ocrText, attachments: [] }
- rev increments on every save; used for sync and conflict detection.
- Ink is my own simple format. Keep it in src/ink/ so it can change safely.

## .fnotes file
A zip of one notebook (or the whole vault) with the same layout plus a
top-level fnotes.json manifest {formatVersion, exportedAt, app}. Used for
export, backup, sharing, and opening on the phone. Import must validate
and never overwrite existing pages silently (conflict copy instead).

## Sync (LAST phase. Do NOT build until I say so)
- Local-first. Provider interface: list, get, put, delete.
- First provider: WebDAV to my home server (an old laptop) over HTTPS,
  reached remotely with Tailscale.
- Network calls go through the Tauri http plugin or Rust, not browser fetch (CORS).
- Per-file sync using etags/rev; only changed pages and assets move.
- Triggers: startup, window focus (max once per 5 min), after idle, on close.
  No polling. Respect "Sync paused" and "Wi-Fi only".
- Conflicts: keep both, save "<title> (conflict copy)".
- Optional end-to-end encryption before upload.
- The file layer built in earlier phases must already be sync-ready:
  per-page files, rev counters, content-addressed assets, atomic writes.

## Features
v1: notebooks/sections/pages, rich text (lists, checklists, tables, images,
    links), autosave, Surface Pen ink with pressure, search (Ctrl+K), trash,
    backups, .fnotes export/import.
v2: tags, canvas mode, drag-and-drop ordering, pen tools, shortcuts, dark mode.
v3: AI actions (free cloud tier, on demand), on-demand OCR, audio + transcription,
    dictation, read aloud, ink to text, password-protected sections, web clipper.
v4 (last): home server sync, then the phone app.

## Out of scope for now
OneNote/Graph, Azure, native .one files, local LLMs, Docker.