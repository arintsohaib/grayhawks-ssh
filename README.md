# Grayhawks SSH 🦅

A premium, open-source SSH client built for Linux and macOS. Grayhawks SSH aims to be a free alternative to Termius, focusing on visual excellence (Glassmorphism), secure identity management, and personal cloud sync.

![Grayhawks SSH Mockup](https://via.placeholder.com/800x450.png?text=Grayhawks+SSH+Glassmorphism+UI)

## ✨ Features

- **Glassmorphism UI:** Modern, vibrant, and transparent interface designed with Vanilla CSS.
- **High-Performance Terminal:** Powered by `xterm.js` for a smooth CLI experience.
- **Identity Vault:** Secure storage for your SSH passwords and Private Keys.
- **Connection Manager:** Easily organize hosts and groups.
- **Docker-First Development:** Fully containerized development environment ensuring consistency across platforms.
- **Cross-Platform Support:** Ready for Debian/Ubuntu (.deb) and macOS (arm64/M4).

## 🚀 Getting Started

### Prerequisites

- **Docker** and **Docker Compose**
- **xhost** (for GUI forwarding on Linux)

### Running the App (Dev Mode)

1. **Build the Development Image:**
   ```bash
   docker build -t grayhawks-dev -f Dockerfile.dev .
   ```

2. **Allow X11 Access:**
   ```bash
   xhost +local:docker
   ```

3. **Launch the Containerized App:**
   ```bash
   sudo docker run -it --rm \
     --env="DISPLAY=$DISPLAY" \
     --env="XAUTHORITY=/tmp/.Xauthority" \
     --env="DBUS_SESSION_BUS_ADDRESS=unix:path=/run/dbus/system_bus_socket" \
     --volume="/tmp/.X11-unix:/tmp/.X11-unix:rw" \
     --volume="${XAUTHORITY:-$HOME/.Xauthority}:/tmp/.Xauthority:rw" \
     --volume="/run/dbus/system_bus_socket:/run/dbus/system_bus_socket" \
     --volume="$(pwd):/app" \
     --device /dev/dri \
     --shm-size=2gb \
     grayhawks-dev npm start
   ```

## 📦 Packaging

### Debian (.deb)
```bash
docker run -it --rm -v "$(pwd):/app" -w /app grayhawks-dev npm run make
```

### macOS (arm64)
```bash
docker run -it --rm -v "$(pwd):/app" -w /app grayhawks-dev npm run make -- --arch arm64 --platform darwin
```

## 🛠 Tech Stack

- **Shell:** Electron
- **Frontend:** React, TypeScript, Vite
- **Terminal:** @xterm/xterm
- **SSH Logic:** ssh2
- **Testing:** Vitest

## 🛡 License

This project is open-source and free to use. License: MIT.

---

*Made with 🦅 by the Grayhawks Team.*
