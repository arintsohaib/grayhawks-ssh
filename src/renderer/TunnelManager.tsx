import React, { useState } from 'react';

interface Tunnel {
    id: string;
    type: 'L' | 'R';
    localPort: number;
    destHost: string;
    destPort: number;
    status: 'active' | 'error';
}

const TunnelManager: React.FC = () => {
    const [tunnels, setTunnels] = useState<Tunnel[]>([]);
    const [type, setType] = useState<'L' | 'R'>('L');
    const [localPort, setLocalPort] = useState(8080);
    const [destHost, setDestHost] = useState('localhost');
    const [destPort, setDestPort] = useState(80);
    const [loading, setLoading] = useState(false);

    const handleAddTunnel = async () => {
        setLoading(true);
        try {
            const config = { localPort, destHost, destPort, remotePort: localPort };
            let success = false;

            if (type === 'L') {
                success = await window.electronAPI.sshForwardLocal(config);
            } else {
                success = await window.electronAPI.sshForwardRemote(config);
            }

            if (success) {
                const newTunnel: Tunnel = {
                    id: Math.random().toString(36).substr(2, 9),
                    type,
                    localPort,
                    destHost,
                    destPort,
                    status: 'active'
                };
                setTunnels([...tunnels, newTunnel]);
            }
        } catch (err) {
            alert('Failed to establish tunnel: ' + err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="sftp-container" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'rgba(0,0,0,0.1)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(8, 9, 10, 0.4)' }}>
                <div>
                    <h2 style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>SSH Tunneling</h2>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Securely forward local and remote traffic.</p>
                </div>
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', padding: '4px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                    <button
                        onClick={() => setType('L')}
                        style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: type === 'L' ? 'var(--accent-primary)' : 'transparent', color: 'white', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                    >Local (L)</button>
                    <button
                        onClick={() => setType('R')}
                        style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: type === 'R' ? 'var(--accent-primary)' : 'transparent', color: 'white', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                    >Remote (R)</button>
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                <div className="custom-scrollbar" style={{ width: '400px', padding: '32px', borderRight: '1px solid var(--glass-border)', overflowY: 'auto' }}>
                    <div style={{ display: 'grid', gap: '24px' }}>
                        <div style={{ display: 'grid', gap: '8px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                {type === 'L' ? 'Local Port to Listen' : 'Remote Port to Listen'}
                            </label>
                            <input
                                type="number" value={localPort} onChange={(e) => setLocalPort(parseInt(e.target.value))}
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '14px', color: 'white', fontSize: '15px' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gap: '8px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Destination Host</label>
                            <input
                                type="text" value={destHost} onChange={(e) => setDestHost(e.target.value)}
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '14px', color: 'white', fontSize: '15px' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gap: '8px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Destination Port</label>
                            <input
                                type="number" value={destPort} onChange={(e) => setDestPort(parseInt(e.target.value))}
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '14px', color: 'white', fontSize: '15px' }}
                            />
                        </div>

                        <button
                            onClick={handleAddTunnel}
                            disabled={loading}
                            style={{
                                marginTop: '12px', padding: '16px', background: 'var(--grad-primary)', border: 'none',
                                borderRadius: '14px', color: 'white', fontWeight: '800', fontSize: '16px',
                                cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
                            }}
                        >
                            {loading ? 'Establishing...' : 'Create Secure Tunnel'}
                        </button>
                    </div>
                </div>

                <div className="custom-scrollbar" style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
                    <div style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '24px', letterSpacing: '1px' }}>Active Business Tunnels</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                        {tunnels.map(t => (
                            <div key={t.id} className="glass" style={{ padding: '20px', borderRadius: '16px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.03)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <div style={{
                                        padding: '4px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: '800',
                                        background: t.type === 'L' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(14, 165, 233, 0.2)',
                                        color: t.type === 'L' ? 'var(--accent-primary)' : 'var(--accent-secondary)'
                                    }}>
                                        {t.type === 'L' ? 'LOCAL' : 'REMOTE'}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#22c55e', fontWeight: '700' }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></span>
                                        ACTIVE
                                    </div>
                                </div>
                                <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>
                                    {t.localPort} <span style={{ color: 'var(--text-muted)', margin: '0 8px' }}>➔</span> {t.destHost}:{t.destPort}
                                </div>
                            </div>
                        ))}
                    </div>
                    {tunnels.length === 0 && (
                        <div style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            padding: '100px 40px', color: 'var(--text-muted)', textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.3 }}>🔒</div>
                            <div style={{ fontSize: '16px', fontWeight: '600' }}>No active tunnels</div>
                            <p style={{ fontSize: '13px', marginTop: '8px', maxWidth: '240px' }}>Configure a local or remote forwarding rule to get started.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TunnelManager;
