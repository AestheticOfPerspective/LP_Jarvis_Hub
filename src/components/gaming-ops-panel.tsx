import React from "react";
import { Icon } from "./arcade/shell";

interface SystemCheck {
  label: string;
  status: "ok" | "warn" | "error" | "pending";
  value?: string;
}

export const GamingOpsPanel: React.FC = () => {
  const checks: SystemCheck[] = [
    { label: "vm.max_map_count", status: "ok", value: "16777216" },
    { label: "File Descriptors (ulimit)", status: "ok", value: "524288" },
    { label: "Wine Version", status: "warn", value: "Proton-GE-8-25 (Update Available)" },
    { label: "RSI Launcher", status: "ok", value: "Installed" },
    { label: "Joystick udev rules", status: "error", value: "Missing / Permissions required" },
  ];

  return (
    <section className="gaming-ops-panel">
      <div className="panel-header">
        <Icon name="target" size={20} />
        <h2>Gaming Ops: Star Citizen</h2>
        <span className="status-badge active">Ops Active</span>
      </div>

      <div className="stats-grid">
        {checks.map((check, i) => (
          <div key={i} className={`stat-card status-${check.status}`}>
            <div className="stat-label">{check.label}</div>
            <div className="stat-value">{check.value}</div>
            <div className={`status-indicator indicator-${check.status}`} />
          </div>
        ))}
      </div>

      <div className="action-bar">
        <button className="primary-btn">
          <Icon name="play" size={14} /> Run Preflight Check
        </button>
        <button className="secondary-btn">
          <Icon name="bolt" size={14} /> Fix Kernel Limits
        </button>
        <button className="secondary-btn">
          <Icon name="plus" size={14} /> Update Wine-GE
        </button>
      </div>

      <div className="terminal-preview">
        <div className="terminal-header">lug-helper.sh --preflight</div>
        <pre className="terminal-content">
          {`[INFO] Checking system requirements...
[OK] Kernel version: 6.8.9-arch1-1
[OK] vm.max_map_count: 16777216
[OK] ulimit -n: 524288
[WARN] Wine version: Proton-GE-8-25. Newer version available (GE-Proton9-4).
[ERROR] HIDRAW access for joysticks: Permission Denied.
[FIX] Suggested action: Apply udev rules via 'lug-helper.sh --fix-udev'`}
        </pre>
      </div>
    </section>
  );
};
