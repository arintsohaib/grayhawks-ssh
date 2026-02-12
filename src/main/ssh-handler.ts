import { Client } from 'ssh2';
import { BrowserWindow, ipcMain } from 'electron';

export class SshHandler {
    private conn: Client | null = null;
    private stream: any = null;

    constructor(private window: BrowserWindow) {
        this.setupIpc();
    }

    private setupIpc() {
        ipcMain.on('ssh-connect', (event, config) => {
            this.connect(config);
        });

        ipcMain.on('ssh-data', (event, data) => {
            if (this.stream) {
                this.stream.write(data);
            }
        });

        ipcMain.on('ssh-resize', (event, { cols, rows }) => {
            if (this.stream) {
                this.stream.setWindow(rows, cols, 0, 0);
            }
        });
    }

    private connect(config: any) {
        if (this.conn) {
            this.conn.end();
        }

        this.conn = new Client();
        this.conn
            .on('ready', () => {
                this.window.webContents.send('ssh-status', 'connected');
                this.conn.shell((err, stream) => {
                    if (err) {
                        this.window.webContents.send('ssh-status', `error: ${err.message}`);
                        return;
                    }
                    this.stream = stream;
                    stream.on('data', (data: Buffer) => {
                        this.window.webContents.send('ssh-output', data.toString());
                    });
                    stream.on('close', () => {
                        this.window.webContents.send('ssh-status', 'disconnected');
                        this.conn.end();
                        this.stream = null;
                    });
                });
            })
            .on('error', (err) => {
                this.window.webContents.send('ssh-status', `error: ${err.message}`);
            })
            .connect({
                host: config.host,
                port: config.port || 22,
                username: config.username,
                password: config.password,
                privateKey: config.privateKey,
            });
    }
}
