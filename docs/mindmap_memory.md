# Grayhawks SSH: Mindmap & Memory

## Core Vision
Build a premium, open-source Termius alternative. 
- **Focus:** Linux (Debian) and macOS.
- **Core Features:** SSH, SFTP, Secure Key Management, Modern UI.
- **Key Differentiator:** Free E2E encrypted sync via user-owned storage.

## Strategic Decisions
- **Framework:** Electron (confirmed via Termius research).
- **Frontend:** React + TypeScript + Vanilla CSS.
- **Terminal:** `node-pty` + `xterm.js`.
- **Security:** `keytar` for system keychain integration.

## Global Rules & Constraints
- **Rule 1:** Only use Docker for any installations or command executions. No local installations on the host PC.
- **Rule 2:** High-end aesthetics (Glassmorphism, vibrant colors, premium feel).
- **Rule 3:** Avoid placeholders; use generated assets.

## Architectural Mindmap
- **Main Process (Node.js):** 
    - Window management.
    - SSH connection handling (using `ssh2`).
    - PTY management (using `node-pty`).
    - Keychain access (using `keytar`).
- **Renderer Process (React):**
    - Dashboard (Connection manager).
    - Terminal View (xterm.js).
    - SFTP Manager (File browser).
    - Settings & Theme Engine.
- **Sync Module:**
    - Encryption layer (AES-GCM).
    - Provider adapters (GitHub Gist, Dropbox, etc.).

## Memory / State
- [2026-02-12] Research phase completed. Termius.deb analyzed.
- [2026-02-12] Decision made to use Docker for all dev tasks.
- [2026-02-12] Project initialized inside Docker with Electron, Vite, and React.
- [2026-02-12] Core UI foundation set up with glassmorphism theme.
