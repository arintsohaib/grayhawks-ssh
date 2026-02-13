import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    sshConnect: (config: any) => ipcRenderer.send('ssh-connect', config),
    sshData: (data: string) => ipcRenderer.send('ssh-data', data),
    sshResize: (cols: number, rows: number) => ipcRenderer.send('ssh-resize', { cols, rows }),
    onSshOutput: (callback: (data: string) => void) =>
        ipcRenderer.on('ssh-output', (_event, value) => callback(value)),
    onSshStatus: (callback: (status: string) => void) =>
        ipcRenderer.on('ssh-status', (_event, value) => callback(value)),
    getConfig: () => ipcRenderer.invoke('storage-get-config'),
    saveHost: (host: any) => ipcRenderer.invoke('storage-save-host', host),
    deleteHost: (hostId: string) => ipcRenderer.invoke('storage-delete-host', hostId),
    getIdentities: () => ipcRenderer.invoke('vault-get-identities'),
    saveIdentity: (identity: any) => ipcRenderer.invoke('vault-save-identity', identity),
    importKey: () => ipcRenderer.invoke('vault-import-key'),
    sftpListDir: (path: string) => ipcRenderer.invoke('sftp-list-dir', path),
    sftpDownload: (remotePath: string, filename: string) =>
        ipcRenderer.invoke('sftp-download', remotePath, filename),
    sftpUpload: (remoteDir: string) =>
        ipcRenderer.invoke('sftp-upload', remoteDir),
    saveSnippet: (snippet: any) => ipcRenderer.invoke('storage-save-snippet', snippet),
    deleteSnippet: (snippetId: string) => ipcRenderer.invoke('storage-delete-snippet', snippetId),
    sshForwardLocal: (config: any) => ipcRenderer.invoke('ssh-forward-local', config),
    sshForwardRemote: (config: any) => ipcRenderer.invoke('ssh-forward-remote', config),
    onSftpStatus: (callback: (status: string) => void) =>
        ipcRenderer.on('sftp-status', (_event, value) => callback(value)),
});
