import React, { useState, useEffect } from 'react';

interface SftpItem {
    filename: string;
    longname: string;
    attrs: any;
    isDirectory: boolean;
}

interface SftpBrowserProps {
    currentPath: string;
    onPathChange: (newPath: string) => void;
}

const SftpBrowser: React.FC<SftpBrowserProps> = ({ currentPath, onPathChange }) => {
    const [items, setItems] = useState<SftpItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadDirectory(currentPath);
    }, [currentPath]);

    const loadDirectory = async (path: string) => {
        setLoading(true);
        setError(null);
        try {
            const list = await window.electronAPI.sftpListDir(path);
            // Sort: Directories first, then alphabetical
            const sortedList = list.sort((a, b) => {
                if (a.isDirectory && !b.isDirectory) return -1;
                if (!a.isDirectory && b.isDirectory) return 1;
                return a.filename.localeCompare(b.filename);
            });
            setItems(sortedList);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleItemClick = (item: SftpItem) => {
        if (item.isDirectory) {
            const newPath = currentPath === '/' ? `/${item.filename}` : `${currentPath}/${item.filename}`;
            onPathChange(newPath);
        }
    };

    const handleBackClick = () => {
        if (currentPath === '/') return;
        const parts = currentPath.split('/').filter(Boolean);
        parts.pop();
        const newPath = '/' + parts.join('/');
        onPathChange(newPath);
    };

    const handleUpload = async () => {
        setLoading(true);
        try {
            const success = await window.electronAPI.sftpUpload(currentPath);
            if (success) {
                await loadDirectory(currentPath);
            }
        } catch (err: any) {
            setError(`Upload failed: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async (item: SftpItem) => {
        setLoading(true);
        try {
            const remotePath = currentPath === '/' ? `/${item.filename}` : `${currentPath}/${item.filename}`;
            await window.electronAPI.sftpDownload(remotePath, item.filename);
        } catch (err: any) {
            setError(`Download failed: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="sftp-container" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="sftp-header" style={{
                marginBottom: '24px', padding: '16px 20px', background: 'rgba(255,255,255,0.03)',
                borderRadius: '16px', border: '1px solid var(--glass-border)',
                display: 'flex', alignItems: 'center', gap: '20px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
            }}>
                <button
                    className="back-button"
                    onClick={handleBackClick}
                    disabled={currentPath === '/'}
                    style={{
                        padding: '10px 20px', borderRadius: '12px', border: 'none',
                        background: currentPath === '/' ? 'rgba(255,255,255,0.05)' : 'var(--grad-primary)',
                        color: 'white', fontWeight: '800', fontSize: '12px', cursor: 'pointer',
                        opacity: currentPath === '/' ? 0.3 : 1,
                        transition: 'all 0.3s ease'
                    }}
                >
                    ← Back
                </button>
                <div className="current-path" style={{
                    fontSize: '14px', fontFamily: 'monospace', color: 'var(--accent-secondary)',
                    letterSpacing: '0.5px', fontWeight: '500', flex: 1
                }}>{currentPath}</div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={() => handleUpload()}
                        disabled={loading}
                        style={{
                            padding: '10px 20px', borderRadius: '12px', border: '1px solid var(--glass-border)',
                            background: 'rgba(255,255,255,0.05)', color: 'white', fontWeight: '700',
                            fontSize: '12px', cursor: 'pointer', transition: 'all 0.3s ease'
                        }}
                    >
                        ↑ Upload
                    </button>
                    <button
                        onClick={() => loadDirectory(currentPath)}
                        style={{
                            padding: '10px', borderRadius: '12px', border: '1px solid var(--glass-border)',
                            background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer'
                        }}
                        title="Refresh"
                    >
                        🔄
                    </button>
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }} className="custom-scrollbar">
                {loading && (
                    <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        padding: '60px', color: 'var(--text-muted)', gap: '16px'
                    }}>
                        <div className="spinner" style={{
                            width: '40px', height: '40px', border: '3px solid rgba(139, 92, 246, 0.1)',
                            borderTop: '3px solid var(--accent-primary)', borderRadius: '50%'
                        }}></div>
                        <span>Cataloging files...</span>
                    </div>
                )}
                {error && (
                    <div style={{
                        padding: '24px', background: 'rgba(239, 68, 68, 0.05)',
                        border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '16px',
                        color: '#ef4444', textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚠️</div>
                        <div style={{ fontWeight: '600' }}>Access Denied</div>
                        <div style={{ opacity: 0.8, fontSize: '13px' }}>{error}</div>
                    </div>
                )}

                {!loading && !error && (
                    <div className="sftp-list" style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                        gap: '16px'
                    }}>
                        {items.map((item) => (
                            <div
                                key={item.filename}
                                className={`sftp-item glass`}
                                onDoubleClick={() => handleItemClick(item)}
                                style={{
                                    padding: '24px 16px', display: 'flex', flexDirection: 'column',
                                    alignItems: 'center', gap: '16px', cursor: 'pointer',
                                    border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)',
                                    textAlign: 'center', borderRadius: '16px', position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                <span style={{
                                    fontSize: '48px',
                                    filter: item.isDirectory ? 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.3))' : 'none'
                                }}>
                                    {item.isDirectory ? '📂' : '📄'}
                                </span>
                                <span style={{
                                    fontSize: '13px', fontWeight: '400',
                                    whiteSpace: 'nowrap', overflow: 'hidden',
                                    textOverflow: 'ellipsis', width: '100%',
                                    color: item.isDirectory ? 'var(--text-main)' : 'var(--text-muted)'
                                }}>{item.filename}</span>

                                {!item.isDirectory && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownload(item);
                                        }}
                                        style={{
                                            marginTop: '8px', padding: '6px 12px', borderRadius: '8px',
                                            border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)',
                                            color: 'white', fontSize: '11px', fontWeight: '700', cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                        className="download-btn"
                                    >
                                        Download
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SftpBrowser;
