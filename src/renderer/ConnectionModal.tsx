import React, { useState } from 'react';

interface ConnectionModalProps {
    onClose: () => void;
    onSave: () => void;
}

const ConnectionModal: React.FC<ConnectionModalProps> = ({ onClose, onSave }) => {
    const [name, setName] = useState('');
    const [host, setHost] = useState('');
    const [port, setPort] = useState('22');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [privateKey, setPrivateKey] = useState('');
    const [authType, setAuthType] = useState<'password' | 'key'>('password');

    const handleImportKey = async () => {
        const key = await window.electronAPI.importKey();
        if (key) setPrivateKey(key);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await window.electronAPI.saveHost({
            id: Date.now().toString(),
            name,
            host,
            port: parseInt(port),
            username,
            password: authType === 'password' ? password : undefined,
            privateKey: authType === 'key' ? privateKey : undefined,
        });
        if (success) {
            onSave();
            onClose();
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            backdropFilter: 'blur(10px) saturate(150%)'
        }}>
            <div className="glass" style={{ width: '480px', padding: '40px', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--grad-primary)' }}></div>
                <h2 style={{ marginBottom: '32px', fontSize: '24px', fontWeight: '700', letterSpacing: '-0.5px' }}>New Connection</h2>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '10px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px' }}>DISPLAY NAME</label>
                        <input className="glass" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Production Edge Node" required style={{ width: '100%', padding: '14px 18px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '14px' }} />
                    </div>

                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ flex: 3 }}>
                            <label style={{ display: 'block', marginBottom: '10px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px' }}>HOST ADDRESS</label>
                            <input className="glass" type="text" value={host} onChange={e => setHost(e.target.value)} placeholder="192.168.1.1" required style={{ width: '100%', padding: '14px 18px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '14px' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '10px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px' }}>PORT</label>
                            <input className="glass" type="number" value={port} onChange={e => setPort(e.target.value)} required style={{ width: '100%', padding: '14px 18px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '14px' }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                        <label style={{ display: 'block', marginBottom: '10px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px' }}>CREDENTIALS</label>
                        <input className="glass" type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="username" required style={{ width: '100%', padding: '14px 18px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '14px', marginBottom: '12px' }} />

                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '4px', marginBottom: '16px', border: '1px solid var(--glass-border)' }}>
                            <button type="button" onClick={() => setAuthType('password')} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', color: 'white', cursor: 'pointer', background: authType === 'password' ? 'var(--accent-primary)' : 'transparent', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}>Password</button>
                            <button type="button" onClick={() => setAuthType('key')} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', color: 'white', cursor: 'pointer', background: authType === 'key' ? 'var(--accent-primary)' : 'transparent', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}>SSH Key</button>
                        </div>

                        {authType === 'password' ? (
                            <input className="glass" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '14px 18px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '14px' }} />
                        ) : (
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <input className="glass" type="text" value={privateKey ? 'Private Key Loaded' : ''} readOnly placeholder="No key selected" style={{ flex: 1, padding: '14px 18px', color: 'var(--accent-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none', background: 'rgba(255,255,255,0.02)', fontSize: '13px', fontWeight: '600' }} />
                                <button type="button" onClick={handleImportKey} className="glass" style={{ padding: '0 20px', color: 'white', borderRadius: '12px', border: '1px solid var(--glass-border)', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>Import</button>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '40px' }}>
                        <button type="button" onClick={onClose} style={{ padding: '14px 28px', color: 'white', background: 'transparent', border: '1px solid var(--glass-border)', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>Cancel</button>
                        <button type="submit" style={{ padding: '14px 32px', background: 'var(--grad-primary)', color: 'white', cursor: 'pointer', border: 'none', borderRadius: '12px', fontWeight: '800', fontSize: '14px', boxShadow: '0 8px 30px rgba(139, 92, 246, 0.4)' }}>Establish Connection</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ConnectionModal;
