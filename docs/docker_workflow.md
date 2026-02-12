# Docker Workflow for Grayhawks SSH

To adhere to the **"Docker Only"** rule, all development commands will be run through a container.

## Dockerfile
I will use a Node.js base image with necessary dependencies for Electron and native modules like `node-pty`.

```dockerfile
FROM node:20-bookworm

# Install dependencies for Electron and native modules
RUN apt-get update && apt-get install -y \
    libnss3 \
    libatk-bridge2.0-0 \
    libcups2 \
    libgbm1 \
    libasound2 \
    libpangocairo-1.0-0 \
    libxss1 \
    libgtk-3-0 \
    build-essential \
    python3 \
    libsecret-1-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Enable corepack for yarn/pnpm if needed
RUN corepack enable

CMD ["bash"]
```

## Usage Patterns
1. **Init Project:**
   `docker build -t grayhawks-dev .`
   `docker run -v $(pwd):/app grayhawks-dev npm init -y`

2. **Install Dependencies:**
   `docker run -v $(pwd):/app grayhawks-dev npm install`

3. **Build/Dev:**
   `docker run -v $(pwd):/app grayhawks-dev npm run build`
