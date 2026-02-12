import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';

const Terminal: React.FC = () => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<XTerm | null>(null);

    useEffect(() => {
        if (!terminalRef.current) return;

        const term = new XTerm({
            cursorBlink: true,
            fontFamily: 'JetBrains Mono, Fira Code, monospace',
            fontSize: 14,
            theme: {
                background: '#0d0f14',
                foreground: '#ffffff',
                cursor: '#7b2ff7',
            },
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);
        term.open(terminalRef.current);
        fitAddon.fit();

        xtermRef.current = term;

        term.onData((data) => {
            window.electronAPI.sshData(data);
        });

        window.electronAPI.onSshOutput((data) => {
            term.write(data);
        });

        window.electronAPI.onSshStatus((status) => {
            term.writeln(`\r\n\x1b[1;35m[Grayhawks]\x1b[0m Status: ${status}`);
        });

        const handleResize = () => {
            fitAddon.fit();
            window.electronAPI.sshResize(term.cols, term.rows);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            term.dispose();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <div ref={terminalRef} style={{ width: '100%', height: '100%' }} />;
};

export default Terminal;
