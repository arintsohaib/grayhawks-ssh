# Walkthrough: Grayhawks SSH GUI

This document walks you through the current state of the **Grayhawks SSH** interface and how to use its core features.

## 1. The Dashboard (Home)
When you first launch the app, you'll see the **Eagle-branded Dashboard**. 
- **Sidebar:** Lists all your saved hosts.
- **Main Area:** Provides a quick-start guide and a "+" button to add your first server.

![Grayhawks Dashboard Mockup](file:///home/debian/.gemini/antigravity/brain/14225294-f293-48e9-9f5f-e92c2f01f63f/grayhawks_ssh_dashboard_mockup_1770842695632.png)

## 2. Adding a New Connection
Click the **"+ New Connection"** button to open the modal.

1. **Display Name:** How you want it to appear in your sidebar (e.g., "Production Web").
2. **Host:** The IP address or domain of your server.
3. **Authentication:** 
   - **Password:** Enter your SSH password.
   - **Key File:** Click **"Import"** to securely load an SSH private key from your machine.
4. **Save:** The connection is instantly added to your sidebar and persisted to disk.

## 3. The Terminal Experience
Click any host in the sidebar to launch a terminal.

- **Real-time Output:** The terminal uses `xterm.js` for high-performance rendering.
- **Resizing:** The terminal automatically adjusts its grid to fit your window size.
- **Multiple States:** You can switch back to the dashboard by clicking "Exit Session".

![Implemented GUI Visualization](file:///home/debian/.gemini/antigravity/brain/14225294-f293-48e9-9f5f-e92c2f01f63f/grayhawks_final_gui_walkthrough.png)

## 4. Identity Vault
All your passwords and keys are handled by the **Identity Vault** in the background. This ensures that even if you have hundreds of servers, your credentials remain organized and secure.

---

### How to run it now:
Use the command from the **[Testing Guide](file:///home/debian/.gemini/antigravity/brain/14225294-f293-48e9-9f5f-e92c2f01f63f/testing_guide.md)** to see this GUI live on your screen!
