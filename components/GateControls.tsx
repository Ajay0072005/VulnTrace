import React, { useState } from 'react';
import { CheckCircle, XCircle, Shield } from 'lucide-react';
import { PipelineRun } from '../types';

export const GateControls: React.FC = () => {
  const [toggles, setToggles] = useState({
    critical: true,
    high: true,
    medium: false
  });

  const history: PipelineRun[] = [
    { id: '#9002', date: '2 mins ago', repo: 'acme-payment-svc', cveCount: 1, status: 'FAILED' },
    { id: '#9001', date: '2 hours ago', repo: 'acme-payment-svc', cveCount: 0, status: 'PASSED' },
    { id: '#8999', date: '5 hours ago', repo: 'frontend-dashboard', cveCount: 3, status: 'FAILED' },
    { id: '#8998', date: '1 day ago', repo: 'acme-auth-lib', cveCount: 0, status: 'PASSED' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      {/* Controls */}
      <div className="bg-vuln-panel border border-vuln-border rounded-lg p-5">
        <h3 className="text-slate-200 font-semibold flex items-center gap-2 mb-4">
          <Shield size={18} className="text-vuln-cyan" />
          Gate Policy
        </h3>
        
        <div className="space-y-4">
          {[
            { key: 'critical', label: 'Fail on Critical CVEs' },
            { key: 'high', label: 'Fail on High CVEs' },
            { key: 'medium', label: 'Fail on Medium CVEs' }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between group">
              <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">{item.label}</span>
              <button 
                onClick={() => setToggles(prev => ({ ...prev, [item.key as keyof typeof toggles]: !prev[item.key as keyof typeof toggles] }))}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${toggles[item.key as keyof typeof toggles] ? 'bg-vuln-cyan' : 'bg-slate-700'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${toggles[item.key as keyof typeof toggles] ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* History Table */}
      <div className="lg:col-span-2 bg-vuln-panel border border-vuln-border rounded-lg p-5">
        <h3 className="text-slate-200 font-semibold mb-4">Recent Pipeline Executions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-black/20">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Run ID</th>
                <th className="px-4 py-3">Repository</th>
                <th className="px-4 py-3">Detected</th>
                <th className="px-4 py-3 rounded-r-lg">Gate Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((run) => (
                <tr key={run.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-slate-400">{run.id}</td>
                  <td className="px-4 py-3 text-slate-200">{run.repo}</td>
                  <td className="px-4 py-3">
                    {run.cveCount > 0 ? (
                      <span className="text-vuln-red font-bold">{run.cveCount} CVEs</span>
                    ) : (
                      <span className="text-slate-500">Clean</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {run.status === 'FAILED' ? (
                        <>
                          <XCircle size={16} className="text-vuln-red" />
                          <span className="text-vuln-red font-bold text-xs">BLOCKED</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle size={16} className="text-vuln-green" />
                          <span className="text-vuln-green font-bold text-xs">PASSED</span>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};