# Testing Guide: Grayhawks SSH

To test the application, you need to run the development environment with GUI support enabled for Docker.

## 1. Running the App with GUI Support

Since Grayhawks SSH is an Electron app, it requires access to your host's display server (X11). Run the following commands from your terminal:

```bash
# Navigate to the project directory
cd /home/debian/CodeRepos/grayhawks-ssh

# Allow Docker to connect to X11
xhost +local:docker

# Run the app
# Added DBUS_SESSION_BUS_ADDRESS=null to avoid host-container bus mismatch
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

## 2. Verification Steps

### A. Host Management
1. Click **"+ New Connection"**.
2. Enter details (Host: `localhost` IF you have an SSH server on your host, or any remote IP).
3. Click **"Save Connection"**.
4. Verify the host appears in the sidebar.

### B. SSH Connectivity
1. Select the newly created host in the sidebar.
2. The terminal should open and attempt to connect.
3. If successful, you will see the remote prompt.
4. Try typing commands like `ls` or `top`.

### C. Identity Vault
1. In the **New Connection** modal, toggle to **"Key File"**.
2. Click **"Import"** to select a private key from your filesystem.
3. Save and verify the connection uses the key.

## 3. Automated Tests
You can run the linter and TypeScript checks:
```bash
docker run -v $(pwd):/app grayhawks-dev npm run lint
```
