import React from 'react';

const HelpPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            backdropFilter: 'blur(10px) saturate(150%)'
        }}>
            <div className="glass custom-scrollbar" style={{ width: '600px', maxHeight: '80vh', padding: '40px', borderRadius: '24px', overflowY: 'auto', position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '20px', cursor: 'pointer' }}
                >✕</button>

                <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Grayhawks Help</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Master your enterprise SSH environment.</p>
                </div>

                <section style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: 'var(--accent-secondary)' }}>Workflow Tips</h3>
                    <div style={{ display: 'grid', gap: '16px' }}>
                        <div className="glass" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ fontWeight: '600', marginBottom: '4px' }}>One-Click Commands</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Use the Snippets sidebar on the right of the terminal to execute saved scripts instantly.</div>
                        </div>
                        <div className="glass" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ fontWeight: '600', marginBottom: '4px' }}>SFTP Navigation</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Double-click folders to browse. Use the "Back" button to go up a level. High-speed listing via native subsystem.</div>
                        </div>
                        <div className="glass" style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Identity Vault</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Your SSH keys and passwords are encrypted and managed centrally for maximum security.</div>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: 'var(--accent-secondary)' }}>Support & Docs</h3>
                    <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                        Grayhawks SSH is built for engineers who demand visual excellence and high performance.
                        For more advanced configuration, visit our <a href="https://github.com/arintsohaib/grayhawks-ssh" target="_blank" style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: '600' }}>GitHub Documentation</a>.
                    </p>
                </section>

                <div style={{ marginTop: '40px', textAlign: 'center' }}>
                    <button
                        onClick={onClose}
                        style={{ padding: '12px 40px', background: 'var(--grad-primary)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4)' }}
                    >Got it!</button>
                </div>
            </div>
        </div>
    );
};

export default HelpPanel;
