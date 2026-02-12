export interface IElectronAPI {
    sshConnect: (config: any) => void;
    sshData: (data: string) => void;
    sshResize: (cols: number, rows: number) => void;
    onSshOutput: (callback: (data: string) => void) => void;
    onSshStatus: (callback: (status: string) => void) => void;
    getConfig: () => Promise<{ hosts: any[]; groups: any[] }>;
    saveHost: (host: any) => Promise<boolean>;
    deleteHost: (hostId: string) => Promise<boolean>;
    getIdentities: () => Promise<any[]>;
    saveIdentity: (identity: any) => Promise<boolean>;
    importKey: () => Promise<string | null>;
}

declare global {
    interface Window {
        electronAPI: IElectronAPI;
    }
}
