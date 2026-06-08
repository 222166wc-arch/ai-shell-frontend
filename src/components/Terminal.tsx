import { useEffect, useRef } from 'preact/hooks';
import { Terminal as XTerminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import type { ServerConfig } from '../types';

interface Props {
  server: ServerConfig | null;
}

export default function Terminal({ server }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<XTerminal | null>(null);
  const fitRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const term = new XTerminal({
      fontSize: 14,
      fontFamily: "Consolas, 'Courier New', monospace",
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#aeafad',
        selectionBackground: '#264f78',
      },
      cursorBlink: true,
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(containerRef.current);
    fitAddon.fit();

    termRef.current = term;
    fitRef.current = fitAddon;

    // Write welcome message
    term.writeln('\x1b[1;36m  AI Shell Terminal\x1b[0m');
    term.writeln('');

    // Handle local input echo (simulated terminal)
    term.onData((data) => {
      if (data === '\r') {
        term.writeln('');
      } else if (data === '\x7f') {
        // Backspace
        const buffer = term.buffer.active;
        if (buffer.cursorX > 0) {
          term.write('\b \b');
        }
      } else {
        term.write(data);
      }
    });

    // Resize observer
    const ro = new ResizeObserver(() => {
      fitAddon.fit();
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      term.dispose();
    };
  }, []);

  // When server changes, write connection info
  useEffect(() => {
    const term = termRef.current;
    if (!term) return;

    if (server) {
      term.writeln('');
      term.writeln(
        `\x1b[1;32m> Connecting to ${server.username}@${server.host}:${server.port} ...\x1b[0m`
      );
      term.writeln(
        `\x1b[1;33m> (Frontend simulation mode - SSH connection not implemented yet)\x1b[0m`
      );
      term.writeln('');
      term.write(`\x1b[1;32m${server.username}@${server.host}\x1b[0m:\x1b[1;34m~\x1b[0m$ `);
    } else {
      term.writeln('');
      term.writeln('\x1b[1;33m> No server selected. Select a server from the left panel.\x1b[0m');
      term.writeln('');
      term.write('\x1b[1;32mlocalhost\x1b[0m:\x1b[1;34m~\x1b[0m$ ');
    }
  }, [server]);

  return (
    <div class="terminal-panel">
      <div class="terminal-header">
        {server ? (
          <span>
            <span class="terminal-dot green"></span>
            {server.username}@{server.host}:{server.port}
          </span>
        ) : (
          <span>
            <span class="terminal-dot gray"></span>
            未连接
          </span>
        )}
      </div>
      <div class="terminal-body" ref={containerRef}></div>
    </div>
  );
}
