import React, { useState, useEffect } from 'react';
import Terminal from './Terminal';
import ConnectionModal from './ConnectionModal';
import SftpBrowser from './SftpBrowser';
import SnippetPanel from './SnippetPanel';
import HelpPanel from './HelpPanel';
import TunnelManager from './TunnelManager';

const App: React.FC = () => {
    const [showTerminal, setShowTerminal] = useState(false);
    const [activeTab, setActiveTab] = useState<'terminal' | 'sftp' | 'tunnels'>('terminal');
    const [currentSftpPath, setCurrentSftpPath] = useState('/');
    const [showModal, setShowModal] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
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
            <div className="sidebar" style={{ backgroundColor: 'rgba(8, 9, 10, 0.8)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                    <div style={{
                        width: '32px', height: '32px', background: 'var(--grad-primary)',
                        borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '18px', fontWeight: 'bold', color: 'white'
                    }}>G</div>
                    <h2 style={{ fontSize: '20px', fontWeight: '600', letterSpacing: '-0.5px' }}>Grayhawks</h2>
                </div>

                <div className="groups">
                    <div className="group-header" style={{
                        marginBottom: '16px', fontWeight: '700', fontSize: '11px',
                        color: 'var(--text-muted)', letterSpacing: '1.2px', textTransform: 'uppercase'
                    }}>Hosts</div>

                    {hosts.map(h => (
                        <div
                            key={h.id}
                            className="group-item"
                            style={{
                                marginBottom: '8px', padding: '12px 16px', borderRadius: '10px', cursor: 'pointer',
                                background: selectedHost?.id === h.id ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                                border: selectedHost?.id === h.id ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            }}
                            onClick={() => handleConnect(h)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '16px', opacity: selectedHost?.id === h.id ? 1 : 0.6 }}>🌐</span>
                                <span style={{ fontSize: '14px', fontWeight: selectedHost?.id === h.id ? '600' : '400' }}>{h.name}</span>
                            </div>
                            <button
                                onClick={(e) => handleDelete(e, h.id)}
                                style={{
                                    background: 'none', border: 'none', color: 'var(--text-muted)',
                                    cursor: 'pointer', fontSize: '14px', opacity: 0.4,
                                    padding: '4px'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.4'}
                                title="Delete"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                    {hosts.length === 0 && (
                        <div style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '13px', fontStyle: 'italic', opacity: 0.6 }}>No hosts yet.</div>
                    )}
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid var(--glass-border)' }}>
                    <button
                        onClick={() => setShowHelp(true)}
                        className="glass"
                        style={{
                            width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '13px',
                            fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px'
                        }}
                    >
                        <span>❓</span> Help & Documentation
                    </button>
                </div>
            </div>

            <div className="main-content">
                <header style={{
                    marginBottom: '32px', display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', padding: '4px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                        <div>
                            <h3 style={{ fontSize: '24px', fontWeight: '600', letterSpacing: '-0.5px' }}>
                                {showTerminal ? selectedHost?.name : 'Dashboard'}
                            </h3>
                            {showTerminal && (
                                <div style={{
                                    fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px',
                                    display: 'flex', alignItems: 'center', gap: '6px'
                                }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }}></span>
                                    {selectedHost?.username}@{selectedHost?.host}
                                </div>
                            )}
                        </div>

                        {showTerminal && (
                            <div className="tabs" style={{
                                display: 'flex', background: 'rgba(255,255,255,0.03)',
                                borderRadius: '12px', padding: '4px', border: '1px solid var(--glass-border)'
                            }}>
                                {['terminal', 'sftp', 'tunnels'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab as any)}
                                        style={{
                                            padding: '8px 20px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                                            background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
                                            color: 'white', fontWeight: '600', fontSize: '13px',
                                            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }}
                                    >
                                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                        {showTerminal && (
                            <button
                                className="glass"
                                style={{
                                    padding: '10px 20px', color: 'white', borderRadius: '10px',
                                    cursor: 'pointer', border: '1px solid var(--glass-border)',
                                    background: 'rgba(255,255,255,0.05)', fontSize: '13px', fontWeight: '600'
                                }}
                                onClick={() => {
                                    setShowTerminal(false);
                                    setActiveTab('terminal');
                                }}
                            >
                                Exit Session
                            </button>
                        )}
                        <button
                            className="glass"
                            style={{
                                padding: '12px 28px', background: 'var(--grad-primary)', color: 'white',
                                borderRadius: '12px', cursor: 'pointer', border: 'none',
                                fontWeight: '700', fontSize: '14px', boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
                            }}
                            onClick={() => setShowModal(true)}
                        >
                            + New Connection
                        </button>
                    </div>
                </header>

                <div className="terminal-container glass" style={{
                    flex: 1, position: 'relative', overflow: 'hidden',
                    background: 'rgba(0, 0, 0, 0.4)', display: 'flex', flexDirection: 'row'
                }}>
                    {showTerminal ? (
                        <>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                                {activeTab === 'terminal' ? (
                                    <Terminal />
                                ) : activeTab === 'sftp' ? (
                                    <SftpBrowser
                                        currentPath={currentSftpPath}
                                        onPathChange={setCurrentSftpPath}
                                    />
                                ) : (
                                    <TunnelManager />
                                )}
                            </div>
                            {activeTab === 'terminal' && (
                                <SnippetPanel onExecute={(content) => window.electronAPI.sshData(content + '\n')} />
                            )}
                        </>
                    ) : (
                        <div style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center',
                            justifyContent: 'center', height: '100%', padding: '60px', textAlign: 'center'
                        }}>
                            <div style={{
                                fontSize: '100px', marginBottom: '40px',
                                filter: 'drop-shadow(0 0 30px var(--accent-glow))'
                            }}>🦅</div>
                            <h2 style={{ marginBottom: '12px', fontSize: '36px', fontWeight: '800', letterSpacing: '-1px' }}>
                                Welcome to Grayhawks
                            </h2>
                            <p style={{ color: 'var(--text-muted)', maxWidth: '480px', lineHeight: '1.7', fontSize: '16px' }}>
                                Secure, visually stunning, and high-performance SSH client for the next generation of engineers.
                            </p>
                            <div style={{ display: 'flex', gap: '16px', marginTop: '48px' }}>
                                <button
                                    onClick={() => setShowModal(true)}
                                    style={{
                                        padding: '16px 40px', color: 'white', background: 'var(--grad-primary)',
                                        borderRadius: '12px', cursor: 'pointer', border: 'none',
                                        fontWeight: '800', fontSize: '16px', boxShadow: '0 8px 30px rgba(139, 92, 246, 0.4)'
                                    }}
                                >
                                    Get Started
                                </button>
                                <button
                                    onMouseDown={(e) => window.open('https://github.com/arintsohaib/grayhawks-ssh', '_blank')}
                                    className="glass"
                                    style={{
                                        padding: '16px 40px', color: 'white', background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '12px', cursor: 'pointer', border: '1px solid var(--glass-border)',
                                        fontWeight: '700', fontSize: '16px'
                                    }}
                                >
                                    Documentation
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {showModal && <ConnectionModal onClose={() => setShowModal(false)} onSave={loadHosts} />}
            {showHelp && <HelpPanel onClose={() => setShowHelp(false)} />}
        </div>
    );
};

export default App;
