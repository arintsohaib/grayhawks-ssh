import { app, ipcMain } from 'electron';
import fs from 'fs';
import path from 'path';

export interface HostConfig {
    id: string;
    name: string;
    host: string;
    port: number;
    username: string;
    password?: string;
    privateKey?: string;
    groupId?: string;
}

export interface GroupConfig {
    id: string;
    name: string;
}

export class StorageHandler {
    private configPath: string;

    constructor() {
        this.configPath = path.join(app.getPath('userData'), 'grayhawks-config.json');
        this.setupIpc();
    }

    private setupIpc() {
        ipcMain.handle('storage-get-config', () => this.loadConfig());
        ipcMain.handle('storage-save-host', (event, host: HostConfig) => this.saveHost(host));
        ipcMain.handle('storage-delete-host', (event, hostId: string) => this.deleteHost(hostId));
    }

    private loadConfig() {
        if (!fs.existsSync(this.configPath)) {
            return { hosts: [], groups: [] };
        }
        try {
            const data = fs.readFileSync(this.configPath, 'utf8');
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to load config', e);
            return { hosts: [], groups: [] };
        }
    }

    private saveConfig(config: { hosts: HostConfig[]; groups: GroupConfig[] }) {
        try {
            fs.writeFileSync(this.configPath, JSON.stringify(config, null, 2));
            return true;
        } catch (e) {
            console.error('Failed to save config', e);
            return false;
        }
    }

    private saveHost(host: HostConfig) {
        const config = this.loadConfig();
        const index = config.hosts.findIndex((h: HostConfig) => h.id === host.id);
        if (index >= 0) {
            config.hosts[index] = host;
        } else {
            config.hosts.push(host);
        }
        return this.saveConfig(config);
    }

    private deleteHost(hostId: string) {
        const config = this.loadConfig();
        config.hosts = config.hosts.filter((h: HostConfig) => h.id !== hostId);
        return this.saveConfig(config);
    }
}
