# Grayhawk Sentinel SSH 🦅🛡️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform: Linux](https://img.shields.io/badge/Platform-Linux-blue.svg)](https://github.com/arintsohaib/grayhawks-ssh/releases)
[![Brand: Grayhawk Sentinel](https://img.shields.io/badge/Brand-Grayhawk%20Sentinel-8b5cf6.svg)](https://grayhawks.com)

**Grayhawk Sentinel SSH** is a premium, open-source SSH client designed for engineers who demand both high-performance and a "billion-dollar" aesthetic. Rivaling industry leaders like Termius, Grayhawk Sentinel delivers a visually stunning [Glassmorphism](https://grayhawks.com) interface combined with enterprise-grade features such as integrated SFTP, secure port forwarding (SSH Tunnels), and a powerful command snippet engine.

---

## 💎 Why Grayhawk Sentinel?

- **Premium Aesthetics:** Experience a modern, vibrant, and translucent interface powered by a custom Glassmorphism design system.
- **Enterprise SFTP:** Fast, native SFTP browser with high-performance file upload and download capabilities.
- **Secure SSH Tunneling:** Easily manage local and remote port forwarding through a dedicated, intuitive UI.
- **Automation Snippets:** Save and execute complex command sequences with a single click.
- **Identity Vault:** Securely manage SSH keys and credentials with local encryption.
- **SEO Optimized & Lightweight:** Built on a modern tech stack for maximum responsiveness and minimal resource footprint.

---

## 🚀 Getting Started

Experience the power of Grayhawk Sentinel in minutes. We use **Docker** to ensure a consistent, secure environment across all systems.

### 1. Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed on your machine.
- `xhost` (for GUI forwarding on Linux machines).

### 2. Development & Live Execution
```bash
# Clone the repository
git clone https://github.com/arintsohaib/grayhawks-ssh.git
cd grayhawks-ssh

# Build the Grayhawk environment
docker build -t grayhawks-dev -f Dockerfile.dev .

# Launch the sentinel interface
xhost +local:docker
sudo docker run -it --rm \
  --env="DISPLAY=$DISPLAY" \
  --env="XAUTHORITY=/tmp/.Xauthority" \
  --volume="/tmp/.X11-unix:/tmp/.X11-unix:rw" \
  --volume="${XAUTHORITY:-$HOME/.Xauthority}:/tmp/.Xauthority:rw" \
  --volume="$(pwd):/app" \
  --device /dev/dri \
  --shm-size=2gb \
  grayhawks-dev npm start
```

---

## 📦 Production Builds

Generate your own enterprise-ready installers using our optimized build pipeline:

- **Debian/Ubuntu (.deb):** `npm run make -- --targets @electron-forge/maker-deb`
- **macOS (Universal):** `npm run make -- --platform darwin`

---

## 🛠 Built With Excellence

Grayhawk Sentinel stands on the shoulders of giants. We credit the following technologies and their respective developers for enabling this vision:

- **[Electron](https://www.electronjs.org/):** The world's leading desktop shell (GitHub/OpenJS Foundation).
- **[React](https://reactjs.org/):** Declarative UI components (Meta Open Source).
- **[Vite](https://vitejs.dev/):** Next-generation frontend tooling (Evan You & Contributors).
- **[xterm.js](https://xtermjs.org/):** The industry-standard terminal emulator (SourceGraph/Microsoft).
- **[ssh2](https://github.com/mscdex/ssh2):** Secure Shell (SSH2) client/server implementation (mscdex).
- **[Typescript](https://www.typescriptlang.org/):** Static typing for enterprise-grade scalability (Microsoft).

---

## 🌐 Official Support & Community

- **Official Website:** [https://grayhawks.com](https://grayhawks.com)
- **Developer:** **Grayhawk Sentinel**
- **Issues:** [GitHub Issues](https://github.com/arintsohaib/grayhawks-ssh/issues)

## 🛡 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

*Securing the horizon with Grayhawk Sentinel.* 🦅
