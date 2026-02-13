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

export interface SnippetConfig {
    id: string;
    name: string;
    content: string;
}

export interface AppConfig {
    hosts: HostConfig[];
    groups: GroupConfig[];
    snippets: SnippetConfig[];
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
        ipcMain.handle('storage-save-snippet', (event, snippet: SnippetConfig) => this.saveSnippet(snippet));
        ipcMain.handle('storage-delete-snippet', (event, snippetId: string) => this.deleteSnippet(snippetId));
    }

    private loadConfig(): AppConfig {
        if (!fs.existsSync(this.configPath)) {
            return { hosts: [], groups: [], snippets: [] };
        }
        try {
            const data = fs.readFileSync(this.configPath, 'utf8');
            const config = JSON.parse(data);
            return {
                hosts: config.hosts || [],
                groups: config.groups || [],
                snippets: config.snippets || [],
            };
        } catch (e) {
            console.error('Failed to load config', e);
            return { hosts: [], groups: [], snippets: [] };
        }
    }

    private saveConfig(config: AppConfig) {
        try {
            fs.writeFileSync(this.configPath, JSON.stringify(config, null, 2));
            return true;
        } catch (e) {
            console.error('Failed to save config', e);
            return false;
        }
    }

    private saveSnippet(snippet: SnippetConfig) {
        const config = this.loadConfig();
        const index = config.snippets.findIndex((s) => s.id === snippet.id);
        if (index >= 0) {
            config.snippets[index] = snippet;
        } else {
            config.snippets.push(snippet);
        }
        return this.saveConfig(config);
    }

    private deleteSnippet(snippetId: string) {
        const config = this.loadConfig();
        config.snippets = config.snippets.filter((s) => s.id !== snippetId);
        return this.saveConfig(config);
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
