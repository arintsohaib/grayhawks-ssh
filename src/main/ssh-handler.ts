import { Client } from 'ssh2';
import { BrowserWindow, ipcMain } from 'electron';
import net from 'net';

export class SshHandler {
    private conn: Client | null = null;
    private stream: any = null;
    private sftp: any = null;
    private localServers: Map<number, net.Server> = new Map();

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

        ipcMain.handle('sftp-list-dir', async (event, path) => {
            return new Promise((resolve, reject) => {
                if (!this.conn || !this.sftp) {
                    return reject(new Error('SSH not connected or SFTP not initialized'));
                }
                this.sftp.readdir(path, (err: any, list: any[]) => {
                    if (err) return reject(err);
                    resolve(list.map((item: any) => ({
                        filename: item.filename,
                        longname: item.longname,
                        attrs: item.attrs,
                        isDirectory: item.attrs.isDirectory(),
                    })));
                });
            });
        });

        ipcMain.handle('ssh-forward-local', async (event, { localPort, destHost, destPort }) => {
            return new Promise((resolve, reject) => {
                if (!this.conn) return reject(new Error('SSH not connected'));

                const server = net.createServer((sock) => {
                    if (!this.conn) return sock.end();
                    this.conn.forwardOut('127.0.0.1', sock.remotePort!, destHost, destPort, (err, stream) => {
                        if (err) return sock.end();
                        sock.pipe(stream).pipe(sock);
                    });
                });

                server.listen(localPort, '127.0.0.1', () => {
                    this.localServers.set(localPort, server);
                    resolve(true);
                });

                server.on('error', (err) => {
                    reject(err);
                });
            });
        });

        ipcMain.handle('ssh-forward-remote', async (event, { remotePort, destHost, destPort }) => {
            return new Promise((resolve, reject) => {
                if (!this.conn) return reject(new Error('SSH not connected'));

                this.conn.forwardIn('0.0.0.0', remotePort, (err) => {
                    if (err) return reject(err);
                    resolve(true);
                });

                this.conn!.on('tcp connection', (info, accept, rejectConn) => {
                    if (info.destPort !== remotePort) return rejectConn();
                    const tunnel = accept();
                    const localSock = net.connect(destPort, destHost, () => {
                        tunnel.pipe(localSock).pipe(tunnel);
                    });
                    localSock.on('error', () => tunnel.end());
                });
            });
        });

        ipcMain.handle('sftp-download', async (event, remotePath, filename) => {
            const { dialog } = require('electron');
            const result = await dialog.showSaveDialog(this.window, {
                defaultPath: filename,
                title: 'Download File'
            });

            if (result.canceled || !result.filePath) return false;

            return new Promise((resolve, reject) => {
                if (!this.sftp) return reject(new Error('SFTP not initialized'));
                this.sftp.fastGet(remotePath, result.filePath, (err: any) => {
                    if (err) return reject(err);
                    resolve(true);
                });
            });
        });

        ipcMain.handle('sftp-upload', async (event, remoteDir) => {
            const { dialog } = require('electron');
            const result = await dialog.showOpenDialog(this.window, {
                properties: ['openFile'],
                title: 'Upload File'
            });

            if (result.canceled || result.filePaths.length === 0) return false;

            const localPath = result.filePaths[0];
            const path = require('path');
            const remotePath = path.join(remoteDir, path.basename(localPath));

            return new Promise((resolve, reject) => {
                if (!this.sftp) return reject(new Error('SFTP not initialized'));
                this.sftp.fastPut(localPath, remotePath, (err: any) => {
                    if (err) return reject(err);
                    resolve(true);
                });
            });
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

                // Initialize SFTP
                this.conn!.sftp((err, sftp) => {
                    if (!err) {
                        this.sftp = sftp;
                        this.window.webContents.send('sftp-status', 'ready');
                    }
                });

                this.conn!.shell((err, stream) => {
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

                        // Cleanup local port forwarding servers
                        this.localServers.forEach(server => server.close());
                        this.localServers.clear();

                        this.conn!.end();
                        this.stream = null;
                        this.sftp = null;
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
