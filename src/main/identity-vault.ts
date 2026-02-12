import { app, ipcMain, dialog } from 'electron';
import fs from 'fs';
import path from 'path';

export interface Identity {
    id: string;
    name: string;
    type: 'password' | 'key';
    privateKey?: string;
    passphrase?: string;
}

export class IdentityVault {
    private vaultPath: string;

    constructor() {
        this.vaultPath = path.join(app.getPath('userData'), 'grayhawks-identities.json');
        this.setupIpc();
    }

    private setupIpc() {
        ipcMain.handle('vault-get-identities', () => this.loadIdentities());
        ipcMain.handle('vault-save-identity', (event, identity: Identity) => this.saveIdentity(identity));
        ipcMain.handle('vault-import-key', async () => {
            const result = await dialog.showOpenDialog({
                properties: ['openFile'],
                title: 'Select SSH Private Key'
            });
            if (!result.canceled && result.filePaths.length > 0) {
                return fs.readFileSync(result.filePaths[0], 'utf8');
            }
            return null;
        });
    }

    private loadIdentities() {
        if (!fs.existsSync(this.vaultPath)) return [];
        try {
            const data = fs.readFileSync(this.vaultPath, 'utf8');
            return JSON.parse(data);
        } catch (e) {
            return [];
        }
    }

    private saveIdentity(identity: Identity) {
        const identities = this.loadIdentities();
        const index = identities.findIndex((i: any) => i.id === identity.id);
        if (index >= 0) identities[index] = identity;
        else identities.push(identity);

        try {
            fs.writeFileSync(this.vaultPath, JSON.stringify(identities, null, 2));
            return true;
        } catch (e) {
            return false;
        }
    }
}
