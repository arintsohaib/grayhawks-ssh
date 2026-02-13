import { describe, it, expect, vi, beforeEach } from 'vitest';
import { StorageHandler } from './storage-handler';
import fs from 'fs';

vi.mock('electron', () => ({
    app: {
        getPath: vi.fn().mockReturnValue('/tmp'),
    },
    ipcMain: {
        handle: vi.fn(),
    },
}));

vi.mock('fs');

describe('StorageHandler', () => {
    let handler: StorageHandler;

    beforeEach(() => {
        vi.clearAllMocks();
        handler = new StorageHandler();
    });

    it('should save and load a host', () => {
        const mockHost = { id: '1', name: 'Test', host: 'localhost', port: 22, username: 'user' };
        const mockConfig: any = { hosts: [mockHost], groups: [], snippets: [] };

        // Mock load
        (fs.existsSync as any).mockReturnValue(true);
        (fs.readFileSync as any).mockReturnValue(JSON.stringify({ hosts: [], groups: [] }));

        handler['saveHost'](mockHost);

        expect(fs.writeFileSync).toHaveBeenCalledWith(
            expect.stringContaining('grayhawks-config.json'),
            expect.stringContaining('"name": "Test"')
        );
    });
});
