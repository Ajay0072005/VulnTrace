import React, { useState, useCallback } from 'react';
import { Github, Search, Upload, CloudLightning, Database, Cpu, Code2, BookOpen, ExternalLink } from 'lucide-react';
import { TerminalLogs } from './components/TerminalLogs';
import { VulnerabilityCards } from './components/VulnerabilityCards';
import { CodeViewer } from './components/CodeViewer';
import { GateControls } from './components/GateControls';
import { LogEntry } from './types';

const App: React.FC = () => {
  const [repoUrl, setRepoUrl] = useState('');
  const [cveId, setCveId] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (source: string, message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, {
      id: Date.now(),
      source,
      message,
      type,
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }]);
  };

  const startScan = useCallback(() => {
    if (!repoUrl || !cveId) return;
    
    setIsScanning(true);
    setScanComplete(false);
    setLogs([]);

    // Simulation Sequence
    setTimeout(() => addLog('System', `Initializing scan for ${repoUrl}`, 'info'), 100);
    setTimeout(() => addLog('Intel Scout', `Querying NVD for ${cveId}...`, 'info'), 800);
    setTimeout(() => addLog('Intel Scout', 'Found spring-security-core 6.1.5 (Matched)', 'warning'), 1500);
    setTimeout(() => addLog('GitHub API', 'Cloning repository to sandbox...', 'info'), 2200);
    setTimeout(() => addLog('Local Auditor', 'Parsing dependency tree (Gradle)...', 'info'), 3000);
    setTimeout(() => addLog('AI Surgeon', 'Analyzing AST for vulnerable sinks...', 'info'), 4500);
    setTimeout(() => addLog('Gemini 2.5', 'Reasoning: Method invocation graph trace...', 'info'), 5500);
    setTimeout(() => addLog('AI Surgeon', 'Vulnerable method found: isFullyAuthenticated()', 'error'), 6500);
    setTimeout(() => addLog('Local Auditor', 'Found match in src/main/java/SecurityMisconfig.java:22', 'error'), 7000);
    setTimeout(() => {
      addLog('VulnTrace', 'Reachability Confirmed. Path is open to public network.', 'error');
      setIsScanning(false);
      setScanComplete(true);
    }, 8000);

  }, [repoUrl, cveId]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Header */}
      <header className="h-16 border-b border-vuln-border bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-vuln-cyan/10 rounded flex items-center justify-center border border-vuln-cyan/50">
              <Cpu className="text-vuln-cyan" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">VulnTrace <span className="text-vuln-cyan">Security Gate</span></h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider hidden sm:block">Not just detecting — confirming reachability</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
            <button className="hover:text-white transition-colors flex items-center gap-1"><BookOpen size={14}/> Docs</button>
            <button className="hover:text-white transition-colors flex items-center gap-1"><Github size={14}/> GitHub</button>
            <div className="h-4 w-px bg-vuln-border mx-1"></div>
            <button className="text-vuln-cyan hover:text-cyan-300 transition-colors">Sign In</button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        
        {/* 2. Input Panel */}
        <div className="bg-vuln-panel/50 border border-vuln-border rounded-xl p-6 shadow-2xl mb-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-vuln-cyan to-transparent opacity-20 group-hover:opacity-50 transition-opacity"></div>
          
          <div className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Target Repository</label>
              <div className="relative">
                <Github className="absolute left-3 top-3 text-slate-500" size={18} />
                <input 
                  type="text" 
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/org/repo" 
                  className="w-full bg-black/50 border border-vuln-border rounded-lg py-2.5 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-vuln-cyan focus:ring-1 focus:ring-vuln-cyan transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            <div className="flex-[0.5] w-full space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">CVE Identifier</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                <input 
                  type="text" 
                  value={cveId}
                  onChange={(e) => setCveId(e.target.value)}
                  placeholder="CVE-2024-XXXX" 
                  className="w-full bg-black/50 border border-vuln-border rounded-lg py-2.5 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-vuln-cyan focus:ring-1 focus:ring-vuln-cyan transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <button 
                onClick={startScan}
                disabled={isScanning || !repoUrl || !cveId}
                className={`flex-1 lg:flex-none px-6 py-2.5 bg-vuln-cyan text-black font-bold rounded-lg hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 ${isScanning ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isScanning ? 'Scanning...' : 'Start Scan'}
                <CloudLightning size={18} />
              </button>
              <button className="p-2.5 border border-vuln-border rounded-lg text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                <Upload size={20} />
              </button>
            </div>
          </div>

          {/* Badges */}
          <div className="flex gap-4 mt-6 pt-4 border-t border-vuln-border/50">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> OSV Database
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> NVD Feed
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span> Gemini AI 2.5
            </div>
          </div>
        </div>

        {/* 3. Logs (Always visible if populated) */}
        {(isScanning || logs.length > 0) && <TerminalLogs logs={logs} />}

        {/* Results Area */}
        {scanComplete && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px flex-1 bg-vuln-border"></div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Database className="text-vuln-cyan" /> Analysis Results
              </h2>
              <div className="h-px flex-1 bg-vuln-border"></div>
            </div>

            {/* 4. Cards */}
            <VulnerabilityCards />

            {/* 5 & 6. Layout Split for Code and Gates */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
              <div className="flex flex-col">
                <h3 className="text-slate-300 font-semibold mb-3 flex items-center gap-2">
                  <Code2 size={18} className="text-vuln-cyan" /> Vulnerable Snippet
                </h3>
                <CodeViewer />
              </div>
              
              <div className="flex flex-col">
                <h3 className="text-slate-300 font-semibold mb-3 flex items-center gap-2">
                   CI/CD Gate Enforcement
                </h3>
                <div className="flex-1">
                   <GateControls />
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 7. Footer */}
      <footer className="border-t border-vuln-border bg-black/40 mt-12 py-8 text-center">
        <p className="text-slate-500 text-sm">
          &copy; 2025 VulnTrace Security Gate. Built for AI-powered AppSec.
        </p>
        <div className="flex justify-center gap-4 mt-2 text-xs text-slate-600">
           <a href="#" className="hover:text-slate-400">Privacy</a>
           <a href="#" className="hover:text-slate-400">Terms</a>
           <a href="#" className="hover:text-slate-400 flex items-center gap-1">Status <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div></a>
        </div>
      </footer>
    </div>
  );
};

export default App;