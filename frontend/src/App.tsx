import { useEffect, useState } from "react";
import {
  Activity,
  AppWindow,
  AudioLines,
  Eye,
  Hand,
  Keyboard,
  Mic,
  Monitor,
  MousePointer2,
  Settings,
  ShieldCheck,
  Sparkles,
  Volume2,
  Wifi,
} from "lucide-react";

type BackendState = "checking" | "online" | "offline";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [backend, setBackend] = useState<BackendState>("checking");
  const [lastChecked, setLastChecked] = useState("Checking connection…");

  const checkBackend = async () => {
    setBackend("checking");
    try {
      const response = await fetch(`${API_URL}/api/health`, {
        signal: AbortSignal.timeout(2500),
      });
      if (!response.ok) throw new Error("Backend health check failed");
      const data = (await response.json()) as { status?: string };
      if (data.status !== "healthy") throw new Error("Unexpected backend status");
      setBackend("online");
      setLastChecked("Connected to local VoiceX service");
    } catch {
      setBackend("offline");
      setLastChecked("Backend not detected. Start the Python API to connect.");
    }
  };

  useEffect(() => {
    void checkBackend();
  }, []);

  const statusLabel =
    backend === "online" ? "Connected" : backend === "offline" ? "Offline" : "Checking";

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><AudioLines size={22} /></div>
          <div><strong>VoiceX</strong><span>DESKTOP ASSISTANT</span></div>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><Monitor size={18} /> Overview</a>
          <a className="nav-item" href="#controls"><MousePointer2 size={18} /> Controls</a>
          <a className="nav-item" href="#activity"><Activity size={18} /> Activity</a>
          <a className="nav-item" href="#settings"><Settings size={18} /> Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="privacy-card">
            <ShieldCheck size={19} />
            <div><strong>Private by design</strong><span>Local-first processing</span></div>
          </div>
          <div className="profile-row">
            <div className="avatar">VX</div>
            <div><strong>Local workspace</strong><span>Personal device</span></div>
          </div>
        </div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-right"><span className="local-tag"><Wifi size={14} /> LOCAL MODE</span><button className="icon-button" aria-label="Settings"><Settings size={18} /></button></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><Sparkles size={14} /> YOUR PERSONAL DESKTOP ASSISTANT</div>
              <h1>Good to see you.</h1>
              <p>One workspace for voice, gestures and hands-free control.</p>
            </div>
            <div className="date-chip"><span className="pulse-dot" /> SYSTEM OVERVIEW</div>
          </section>

          <section className="status-banner">
            <div className="status-icon"><Activity size={20} /></div>
            <div className="status-copy"><strong>VoiceX service</strong><span>{lastChecked}</span></div>
            <div className={`status-pill ${backend}`}><span /> {statusLabel}</div>
            <button className="secondary-button" onClick={() => void checkBackend()}>Refresh status</button>
          </section>

          <div className="section-heading" id="controls"><div><span className="eyebrow">CONTROL CENTER</span><h2>Your interaction modes</h2></div><span className="muted-note">Feature availability updates as modules are built</span></div>

          <section className="mode-grid">
            <article className="mode-card voice-card">
              <div className="card-top"><div className="mode-icon purple"><Mic size={21} /></div><span className="mode-state planned">IN DEVELOPMENT</span></div>
              <h3>Voice control</h3>
              <p>Use voice commands to open apps, dictate text and control your desktop.</p>
              <div className="card-footer"><span><Keyboard size={15} /> Shortcut activation planned</span><span className="arrow">↗</span></div>
            </article>
            <article className="mode-card">
              <div className="card-top"><div className="mode-icon blue"><Eye size={21} /></div><span className="mode-state planned">PLANNED</span></div>
              <h3>Eye tracking</h3>
              <p>Move the pointer with your gaze and use calibrated gestures to click.</p>
              <div className="card-footer"><span><Monitor size={15} /> Webcam-based</span><span className="arrow">↗</span></div>
            </article>
            <article className="mode-card">
              <div className="card-top"><div className="mode-icon green"><Hand size={21} /></div><span className="mode-state planned">PLANNED</span></div>
              <h3>Hand gestures</h3>
              <p>Control pointer movement, clicks and scrolling with hand gestures.</p>
              <div className="card-footer"><span><AppWindow size={15} /> Webcam-based</span><span className="arrow">↗</span></div>
            </article>
          </section>

          <div className="lower-grid">
            <section className="panel-card" id="activity">
              <div className="panel-title"><div><span className="eyebrow">LIVE OVERVIEW</span><h2>System activity</h2></div><span className="live-indicator"><span /> LIVE STATUS</span></div>
              <div className="activity-empty"><div className="empty-icon"><Activity size={22} /></div><strong>No activity yet</strong><span>VoiceX actions will appear here as features become available.</span></div>
            </section>
            <section className="panel-card quick-panel" id="settings">
              <div className="panel-title"><div><span className="eyebrow">DEVICE</span><h2>Environment</h2></div><Volume2 size={18} className="panel-muted-icon" /></div>
              <div className="device-row"><span className="device-icon"><Monitor size={17} /></span><div><strong>Desktop application</strong><span>Electron shell</span></div><span className="tiny-check">READY</span></div>
              <div className="device-row"><span className="device-icon"><Wifi size={17} /></span><div><strong>Local API</strong><span>127.0.0.1:8000</span></div><span className={`tiny-check ${backend === "online" ? "" : "not-ready"}`}>{backend === "online" ? "ONLINE" : statusLabel.toUpperCase()}</span></div>
              <div className="device-row"><span className="device-icon"><ShieldCheck size={17} /></span><div><strong>Privacy mode</strong><span>Local-first design</span></div><span className="tiny-check">ON</span></div>
            </section>
          </div>

          <footer className="footer-note"><span>VoiceX <b>v0.1.0</b> · Early development</span><span><ShieldCheck size={13} /> Your data stays on your device by design</span></footer>
        </div>
      </section>
    </main>
  );
}

export default App;
