import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const CodeViewer: React.FC = () => {
  return (
    <div className="bg-vuln-panel border border-vuln-border rounded-lg overflow-hidden h-full">
      <div className="bg-black/30 px-4 py-2 border-b border-vuln-border flex justify-between items-center">
        <span className="text-xs font-mono text-slate-400">src/main/java/com/app/SecurityMisconfig.java</span>
        <span className="flex items-center gap-1 text-vuln-red text-xs font-bold animate-pulse">
          <AlertTriangle size={12} />
          VULNERABLE SINK DETECTED
        </span>
      </div>
      <div className="p-4 overflow-x-auto font-mono text-sm leading-6">
        <div className="text-slate-500">18 &nbsp;&nbsp;public void checkAccess(Authentication trustResolver) {"{"}</div>
        <div className="text-slate-500">19 &nbsp;&nbsp;&nbsp;&nbsp;// Bypass check implemented incorrectly</div>
        <div className="text-slate-500">20 &nbsp;&nbsp;&nbsp;&nbsp;boolean bypass = System.getProperty("debug") != null;</div>
        <div className="text-slate-500">21</div>
        
        <div className="bg-vuln-red/10 border-l-2 border-vuln-red -mx-4 px-4 py-1">
          <span className="text-slate-500 select-none">22</span> 
          <span className="text-vuln-red ml-3 font-bold">if (trustResolver.isFullyAuthenticated(null)) {"{"}</span>
        </div>
        
        <div className="text-slate-500">23 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;System.out.println("⚠️ ACCESS GRANTED to Sensitive Admin Module");</div>
        <div className="text-slate-500">24 &nbsp;&nbsp;&nbsp;&nbsp;{"}"}</div>
        <div className="text-slate-500">25 &nbsp;&nbsp;{"}"}</div>
      </div>
    </div>
  );
};