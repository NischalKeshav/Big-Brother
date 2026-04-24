import { Terminal, FileEdit, Activity, Cpu, HardDrive, PlaySquare } from 'lucide-react';

// Mock Data
const commands = [
  { id: 1, cmd: "pnpm install", status: "running", time: "10:24 AM" },
  { id: 2, cmd: "vite build", status: "queued", time: "-" },
  { id: 3, cmd: "npm run lint", status: "done", time: "10:20 AM" },
  { id: 4, cmd: "rm -rf .cache", status: "done", time: "10:15 AM" }
];

const filesEdited = [
  { id: 1, file: "package.json", action: "modified" },
  { id: 2, file: "pnpm-lock.yaml", action: "modified" },
  { id: 3, file: "src/App.tsx", action: "added" },
  { id: 4, file: ".env.local", action: "deleted" }
];

const terminalOutput = `> bigbrother@0.0.0 dev /home/project
> vite

Port 5173 is in use, trying another one...

  VITE v8.0.10  ready in 486 ms

  ➜  Local:   http://localhost:5174/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

10:24:12 AM [vite] hmr update /src/App.tsx
10:24:15 AM [vite] hmr update /src/pages/ControlPanel.tsx
`;

export default function ControlPanel() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-grid">
        
        {/* Left Aside */}
        <div className="dash-panel aside-left">
          <div className="dash-header">
            <PlaySquare size={18} className="icon" /> Commands
          </div>
          <div className="dash-content list-view">
            {commands.map(c => (
              <div key={c.id} className={`list-item ${c.status === 'running' ? 'active-item' : ''}`}>
                <div className="cmd-text">{c.cmd}</div>
                <div className={`status-badge status-${c.status}`}>{c.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Element */}
        <div className="dash-panel main-middle">
          <div className="dash-header">
            <Terminal size={18} className="icon" /> Terminal Output
          </div>
          <div className="dash-content terminal-view">
            <pre>{terminalOutput}</pre>
          </div>
        </div>

        {/* Right Aside */}
        <div className="dash-panel aside-right">
          <div className="dash-header">
            <FileEdit size={18} className="icon" /> Files Edited
          </div>
          <div className="dash-content list-view">
            {filesEdited.map(f => (
              <div key={f.id} className="list-item">
                <div className="file-text">{f.file}</div>
                <div className={`action-badge action-${f.action}`}>{f.action}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Element */}
        <div className="dash-panel bottom-panel">
          <div className="dash-header">
            <Activity size={18} className="icon" /> Performance & Memory Usage
          </div>
          <div className="dash-content stats-view">
            <div className="stat-box">
              <Cpu size={32} className="stat-icon" />
              <div className="stat-info">
                <div className="stat-label">CPU Usage</div>
                <div className="stat-value">42%</div>
                <div className="progress-bar"><div className="progress" style={{width: '42%'}}></div></div>
              </div>
            </div>
            <div className="stat-box">
              <HardDrive size={32} className="stat-icon" />
              <div className="stat-info">
                <div className="stat-label">Memory Usage</div>
                <div className="stat-value">2.4 GB / 8.0 GB</div>
                <div className="progress-bar"><div className="progress" style={{width: '30%', backgroundColor: '#2ecc71'}}></div></div>
              </div>
            </div>
            <div className="stat-box">
              <Activity size={32} className="stat-icon" />
              <div className="stat-info">
                <div className="stat-label">Network I/O</div>
                <div className="stat-value">12 MB/s &darr;  4 MB/s &uarr;</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
