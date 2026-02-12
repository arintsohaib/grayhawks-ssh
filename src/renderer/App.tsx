import React, { useState, useEffect } from 'react';
import Terminal from './Terminal';
import ConnectionModal from './ConnectionModal';

const App: React.FC = () => {
    const [showTerminal, setShowTerminal] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [hosts, setHosts] = useState<any[]>([]);
    const [selectedHost, setSelectedHost] = useState<any>(null);

    const loadHosts = async () => {
        const config = await window.electronAPI.getConfig();
        setHosts(config.hosts);
    };

    useEffect(() => {
        loadHosts();
    }, []);

    const handleConnect = (host: any) => {
        setSelectedHost(host);
        setShowTerminal(true);
        window.electronAPI.sshConnect(host);
    };

    const handleDelete = async (e: React.MouseEvent, hostId: string) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this host?')) {
            const success = await window.electronAPI.deleteHost(hostId);
            if (success) {
                loadHosts();
                if (selectedHost?.id === hostId) {
                    setShowTerminal(false);
                    setSelectedHost(null);
                }
            }
        }
    };

    return (
        <div className="container" style={{ display: 'flex', width: '100%', height: '100%' }}>
            <div className="sidebar glass">
                <h2 style={{ marginBottom: '30px', color: 'var(--accent-primary)', fontSize: '24px' }}>Grayhawks SSH</h2>
                <div className="groups">
                    <div className="group-header" style={{ marginBottom: '15px', fontWeight: 'bold', fontSize: '11px', color: 'var(--text-secondary)', letterSpacing: '1px' }}>HOSTS</div>
                    {hosts.map(h => (
                        <div
                            key={h.id}
                            className="group-item"
                            style={{
                                marginBottom: '5px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer',
                                background: selectedHost?.id === h.id ? 'rgba(123, 47, 247, 0.2)' : 'transparent',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.2s'
                            }}
                            onClick={() => handleConnect(h)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '10px', fontSize: '14px' }}>🌐</span>
                                <span style={{ fontSize: '14px' }}>{h.name}</span>
                            </div>
                            <button
                                onClick={(e) => handleDelete(e, h.id)}
                                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', fontSize: '12px' }}
                                title="Delete"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                    {hosts.length === 0 && (
                        <div style={{ padding: '10px', color: 'var(--text-secondary)', fontSize: '13px', fontStyle: 'italic' }}>No hosts yet.</div>
                    )}
                </div>
            </div>
            <div className="main-content">
                <header style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '20px', fontWeight: '500' }}>{showTerminal ? `Terminal: ${selectedHost?.name}` : 'Dashboard'}</h3>
                        {showTerminal && <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>{selectedHost?.username}@{selectedHost?.host}:{selectedHost?.port}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {showTerminal && (
                            <button
                                className="glass"
                                style={{ padding: '10px 20px', color: 'white', borderRadius: '8px', cursor: 'pointer', border: 'none' }}
                                onClick={() => setShowTerminal(false)}
                            >
                                Exit Session
                            </button>
                        )}
                        <button
                            className="glass"
                            style={{
                                padding: '12px 24px', background: 'var(--accent-primary)', color: 'white',
                                borderRadius: '10px', cursor: 'pointer', border: 'none', fontWeight: '600'
                            }}
                            onClick={() => setShowModal(true)}
                        >
                            + New Connection
                        </button>
                    </div>
                </header>
                <div className="terminal-container glass" style={{ position: 'relative' }}>
                    {showTerminal ? (
                        <Terminal />
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px', textAlign: 'center' }}>
                            <div style={{ fontSize: '80px', marginBottom: '30px' }}>🦅</div>
                            <h2 style={{ marginBottom: '10px', fontSize: '28px' }}>Grayhawks SSH</h2>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: '1.6' }}>
                                Your premium, fully open-source SSH client. Ready for secure remote operations.
                            </p>
                            <div style={{ display: 'flex', gap: '15px', marginTop: '40px' }}>
                                <button
                                    onClick={() => setShowModal(true)}
                                    className="glass"
                                    style={{ padding: '12px 30px', color: 'white', background: 'var(--accent-primary)', borderRadius: '10px', cursor: 'pointer', border: 'none', fontWeight: 'bold' }}
                                >
                                    Create New Connection
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {showModal && <ConnectionModal onClose={() => setShowModal(false)} onSave={loadHosts} />}
        </div>
    );
};

export default App;
