export interface IElectronAPI {
    sshConnect: (config: any) => void;
    sshData: (data: string) => void;
    sshResize: (cols: number, rows: number) => void;
    onSshOutput: (callback: (data: string) => void) => void;
    onSshStatus: (callback: (status: string) => void) => void;
    getConfig: () => Promise<{
        hosts: any[];
        groups: any[];
        snippets: any[];
    }>;
    saveHost: (host: any) => Promise<boolean>;
    deleteHost: (hostId: string) => Promise<boolean>;
    getIdentities: () => Promise<any[]>;
    saveIdentity: (identity: any) => Promise<boolean>;
    importKey: () => Promise<string | null>;
    sftpListDir: (path: string) => Promise<any[]>;
    sftpDownload: (remotePath: string, filename: string) => Promise<boolean>;
    sftpUpload: (remoteDir: string) => Promise<boolean>;
    saveSnippet: (snippet: any) => Promise<boolean>;
    deleteSnippet: (snippetId: string) => Promise<boolean>;
    sshForwardLocal: (config: { localPort: number, destHost: string, destPort: number }) => Promise<boolean>;
    sshForwardRemote: (config: { remotePort: number, destHost: string, destPort: number }) => Promise<boolean>;
    onSftpStatus: (callback: (status: string) => void) => void;
}

declare global {
    interface Window {
        electronAPI: IElectronAPI;
    }
}
