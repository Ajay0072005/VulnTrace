export interface LogEntry {
  id: number;
  source: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}

export interface ScanResult {
  dependency: string;
  version: string;
  cveId: string;
  severity: number;
  file: string;
  line: number;
  method: string;
  reachable: boolean;
}

export interface PipelineRun {
  id: string;
  date: string;
  repo: string;
  cveCount: number;
  status: 'PASSED' | 'FAILED';
}