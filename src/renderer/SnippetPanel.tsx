import React, { useState, useEffect } from 'react';

interface Snippet {
    id: string;
    name: string;
    content: string;
}

interface SnippetPanelProps {
    onExecute: (content: string) => void;
}

const SnippetPanel: React.FC<SnippetPanelProps> = ({ onExecute }) => {
    const [snippets, setSnippets] = useState<Snippet[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newName, setNewName] = useState('');
    const [newContent, setNewContent] = useState('');

    const loadSnippets = async () => {
        const config = await window.electronAPI.getConfig();
        setSnippets(config.snippets || []);
    };

    useEffect(() => {
        loadSnippets();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await window.electronAPI.saveSnippet({
            id: Date.now().toString(),
            name: newName,
            content: newContent
        });
        if (success) {
            setNewName('');
            setNewContent('');
            setShowAddModal(false);
            loadSnippets();
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Delete this snippet?')) {
            const success = await window.electronAPI.deleteSnippet(id);
            if (success) loadSnippets();
        }
    };

    return (
        <div className="snippet-panel glass" style={{
            width: '240px', borderLeft: '1px solid var(--glass-border)',
            display: 'flex', flexDirection: 'column', height: '100%'
        }}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-muted)', letterSpacing: '1px' }}>SNIPPETS</span>
                <button
                    onClick={() => setShowAddModal(true)}
                    style={{ background: 'var(--grad-primary)', border: 'none', color: 'white', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
                >+</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                {snippets.map(s => (
                    <div
                        key={s.id}
                        className="snippet-item"
                        style={{
                            padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--glass-border)', marginBottom: '8px', cursor: 'pointer',
                            position: 'relative', overflow: 'hidden'
                        }}
                        onClick={() => onExecute(s.content)}
                    >
                        <div style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>{s.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.content}</div>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(s.id); }}
                            style={{ position: 'absolute', top: '8px', right: '8px', background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '10px', cursor: 'pointer', opacity: 0.3 }}
                        >✕</button>
                    </div>
                ))}
            </div>

            {showAddModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
                    <div className="glass" style={{ width: '360px', padding: '30px', borderRadius: '20px' }}>
                        <h3 style={{ marginBottom: '20px' }}>New Snippet</h3>
                        <form onSubmit={handleSave}>
                            <input
                                className="glass"
                                value={newName}
                                onChange={e => setNewName(e.target.value)}
                                placeholder="Snippet Name (e.g. Update System)"
                                required
                                style={{ width: '100%', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'white', marginBottom: '16px', outline: 'none' }}
                            />
                            <textarea
                                className="glass"
                                value={newContent}
                                onChange={e => setNewContent(e.target.value)}
                                placeholder="Command contents..."
                                required
                                style={{ width: '100%', height: '120px', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'white', marginBottom: '20px', outline: 'none', resize: 'none', fontFamily: 'monospace' }}
                            />
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setShowAddModal(false)} className="glass" style={{ padding: '8px 20px', border: '1px solid var(--glass-border)', cursor: 'pointer', color: 'white' }}>Cancel</button>
                                <button type="submit" style={{ padding: '8px 20px', background: 'var(--grad-primary)', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SnippetPanel;
