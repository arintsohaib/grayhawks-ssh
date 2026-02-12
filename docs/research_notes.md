# Research Notes: Termius & Competition

## Termius Core Features
- **Connectivity:** SSH, SFTP, Mosh, Telnet, Serial.
- **Organization:** Hosts, Groups, Tags, Nested Folders.
- **Automation:** Snippets (scripts) with multi-host execution.
- **Security:** Keychain, 2FA, Biometric lock, SSH Certificates, Agent Forwarding.
- **Cloud Sync:** Syncs everything across platforms (Desktop, Mobile, Web). This is their primary monetization point.
- **UI/UX:** Modern, dark-themed, tabbed interface, split panes.

## Termius Technology Stack (Inferred)
- **Frontend:** React, TypeScript, Redux.
- **Desktop:** Electron.
- **Mobile:** React Native.
- **Backend:** Python/Django (API), PostgreSQL.

## Strategic Advantage for Grayhawks SSH
To compete effectively as an open-source alternative, Grayhawks SSH should focus on:
1. **Free E2E Encrypted Sync:** Allow users to use their own storage (GitHub Gists, Dropbox, Google Drive, or self-hosted MinIO) for syncing.
2. **Deep Desktop Integration:** Better integration with Linux (native notifications, tray icons) and Mac (Keychain).
3. **Plugin System:** Allow the community to build extensions (e.g., AI assistants, custom themes, protocol support).
4. **Performance:** Aim for a snappier experience than Electron if possible (consider Tauri).

## Technical Findings from `.deb` Analysis
- **Core Native Modules:**
  - `node-pty`: For high-performance pseudo-terminals.
  - `keytar`: For secure credential storage in the system keychain/secret-service.
  - `mosh`: Native support for the Mosh protocol.
  - `serialport`: For serial connection support.
- **Application Structure:** Standard Electron bundle with compiled React/TypeScript assets.
- **Key Services Identified:**
  - SSH (Core)
  - SFTP (File transfer)
  - Mosh (Mobile Shell)
  - Serial (Local hardware)
  - Keychain Vault (Secure storage for keys/passwords)

## Technical Roadmap Ideas
- **Terminal Emulator:** [xterm.js](https://xtermjs.org/) (Industry standard).
- **Pseudo-terminal:** `node-pty` (as used by Termius and VS Code).
- **SSH Library:** `ssh2` (Node.js).
- **Secure Storage:** `keytar` for system keychain integration.
- **Configuration Storage:** SQLite (Local) + JSON/YAML exports for sync.
- **UI Components:** Customized Vanilla CSS with a focus on "Glassmorphism" and high-end aesthetics.
