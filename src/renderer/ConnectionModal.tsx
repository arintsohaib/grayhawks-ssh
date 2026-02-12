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
            background: 'rgba(0,0,0,0.82)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            backdropFilter: 'blur(4px)'
        }}>
            <div className="glass" style={{ width: '450px', padding: '35px', borderRadius: '20px' }}>
                <h2 style={{ marginBottom: '25px', color: 'var(--accent-primary)', fontSize: '22px' }}>New Connection</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>DISPLAY NAME</label>
                        <input className="glass" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="My Server" required style={{ width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                    </div>

                    <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                        <div style={{ flex: 3 }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>HOST</label>
                            <input className="glass" type="text" value={host} onChange={e => setHost(e.target.value)} placeholder="192.168.1.1" required style={{ width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>PORT</label>
                            <input className="glass" type="number" value={port} onChange={e => setPort(e.target.value)} required style={{ width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>USERNAME</label>
                        <input className="glass" type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="root" required style={{ width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>AUTHENTICATION</label>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                            <button type="button" onClick={() => setAuthType('password')} className="glass" style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', color: authType === 'password' ? 'var(--accent-secondary)' : 'white', cursor: 'pointer', background: authType === 'password' ? 'rgba(47, 210, 247, 0.1)' : 'transparent' }}>Password</button>
                            <button type="button" onClick={() => setAuthType('key')} className="glass" style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', color: authType === 'key' ? 'var(--accent-secondary)' : 'white', cursor: 'pointer', background: authType === 'key' ? 'rgba(47, 210, 247, 0.1)' : 'transparent' }}>Key File</button>
                        </div>

                        {authType === 'password' ? (
                            <input className="glass" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                        ) : (
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input className="glass" type="text" value={privateKey ? 'Key Loaded' : ''} readOnly placeholder="No key selected" style={{ flex: 1, padding: '12px', color: 'white', border: 'none', borderRadius: '8px', outline: 'none' }} />
                                <button type="button" onClick={handleImportKey} className="glass" style={{ padding: '0 15px', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Import</button>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '30px' }}>
                        <button type="button" onClick={onClose} style={{ padding: '12px 25px', color: 'white', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" style={{ padding: '12px 25px', background: 'var(--accent-primary)', color: 'white', cursor: 'pointer', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>Save Connection</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ConnectionModal;
