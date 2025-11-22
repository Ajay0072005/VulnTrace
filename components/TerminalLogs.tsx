import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal as TerminalIcon } from 'lucide-react';

interface TerminalLogsProps {
  logs: LogEntry[];
}

export const TerminalLogs: React.FC<TerminalLogsProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'error': return 'text-vuln-red';
      case 'warning': return 'text-yellow-400';
      case 'success': return 'text-vuln-cyan';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="w-full bg-black/40 backdrop-blur-md border border-vuln-border rounded-lg overflow-hidden shadow-xl mt-6">
      <div className="bg-vuln-panel border-b border-vuln-border px-4 py-2 flex items-center gap-2">
        <TerminalIcon size={16} className="text-vuln-cyan" />
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Live Analysis Stream</span>
      </div>
      <div className="p-4 font-mono text-sm h-64 overflow-y-auto custom-scrollbar">
        {logs.length === 0 && (
          <div className="text-slate-600 animate-pulse">Waiting for input stream...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="mb-1 flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
            <span className={`font-bold shrink-0 ${getColor(log.type)} w-32`}>[{log.source}]</span>
            <span className="text-slate-300">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};