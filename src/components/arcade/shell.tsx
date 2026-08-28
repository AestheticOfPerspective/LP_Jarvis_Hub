import React from "react";
import Link from "next/link";

interface IconProps {
  name: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, size = 16 }) => {
  const paths: Record<string, React.ReactNode> = {
    home: (
      <>
        <path d="M3 11.5L10 5l7 6.5V17a1 1 0 0 1-1 1h-3v-5H7v5H4a1 1 0 0 1-1-1z" />
      </>
    ),
    quest: (
      <>
        <circle cx="10" cy="10" r="6.5" />
        <path d="M10 6v4l2.5 1.5" />
      </>
    ),
    trophy: (
      <>
        <path d="M6 4h8v3a4 4 0 1 1-8 0z" />
        <path d="M4 5h2M14 5h2" />
        <path d="M8 12v2h4v-2" />
        <path d="M7 16h6" />
      </>
    ),
    feed: (
      <>
        <path d="M4 6h12M4 10h12M4 14h8" />
      </>
    ),
    library: (
      <>
        <rect x="4" y="4" width="5" height="12" rx="1" />
        <rect x="11" y="4" width="5" height="7" rx="1" />
        <rect x="11" y="13" width="5" height="3" rx="1" />
      </>
    ),
    streams: (
      <>
        <rect x="3" y="5" width="14" height="9" rx="1.5" />
        <path d="M8 17h4" />
        <path d="M9 9l3 1.5L9 12z" fill="currentColor" stroke="none" />
      </>
    ),
    friends: (
      <>
        <circle cx="7" cy="8" r="3" />
        <circle cx="14" cy="9" r="2.5" />
        <path d="M2 16c0-2.5 2.5-4 5-4s5 1.5 5 4" />
        <path d="M11 16c.5-2 2-3 3.5-3s3 1 3.5 3" />
      </>
    ),
    market: (
      <>
        <path d="M3 7l1.5-3h11L17 7" />
        <rect x="3" y="7" width="14" height="10" rx="1" />
        <path d="M7 11h6" />
      </>
    ),
    chat: (
      <path d="M4 4h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H8l-3.5 3v-3H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    ),
    settings: (
      <>
        <circle cx="10" cy="10" r="2.5" />
        <path d="M10 3v2M10 15v2M3 10h2M15 10h2M5.2 5.2l1.4 1.4M13.4 13.4l1.4 1.4M5.2 14.8l1.4-1.4M13.4 6.6l1.4-1.4" />
      </>
    ),
    bell: (
      <>
        <path d="M5 14h10l-1.5-2V9a3.5 3.5 0 0 0-7 0v3z" />
        <path d="M8 16a2 2 0 0 0 4 0" />
      </>
    ),
    search: (
      <>
        <circle cx="9" cy="9" r="5" />
        <path d="M13 13l3 3" />
      </>
    ),
    filter: (
      <>
        <path d="M3 5h14M5 10h10M8 15h4" />
      </>
    ),
    chevron: <path d="M7 5l5 5-5 5" />,
    fire: (
      <path d="M10 3c1 2-1 3 0 5 1 1.5 3 .5 3 3a3 3 0 0 1-6 0c0-2 1-3 3-8z" />
    ),
    bolt: (
      <path d="M11 3l-5 8h4l-1 6 5-8h-4z" fill="currentColor" stroke="none" />
    ),
    star: (
      <path d="M10 3l2.2 4.5 5 .7-3.6 3.5.9 5L10 14.3 5.5 16.7.9-5L2.8 8.2l5-.7z" />
    ),
    eye: (
      <>
        <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z" />
        <circle cx="10" cy="10" r="2" />
      </>
    ),
    plus: <path d="M10 4v12M4 10h12" />,
    play: <path d="M6 4l10 6-10 6z" fill="currentColor" stroke="none" />,
    arrowUp: <path d="M5 13l5-5 5 5" />,
    arrowDn: <path d="M5 7l5 5 5-5" />,
    crown: <path d="M3 14l2-7 3 3 2-5 2 5z" />,
    target: (
      <>
        <circle cx="10" cy="10" r="6" />
        <circle cx="10" cy="10" r="3" />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
};

interface BrandProps {
  brandName?: string;
  brandMark?: string;
  dotText?: string;
}

export const Brand: React.FC<BrandProps> = ({
  brandName = "Live.Play",
  brandMark = "LP",
  dotText = ".",
}) => (
   <Link href="/" className="brand">
    <div className="brand-mark">{brandMark}</div>
    <div className="brand-name">
      {brandName.split(".")[0]}
      <span className="dot">{dotText}</span>
      {brandName.split(".")[1]}
    </div>
  </Link>
);

interface SidebarProps {
  active?: string;
  questCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ active, questCount = 0 }) => (
  <aside className="sidebar">
    <Brand />
    <nav className="nav" aria-label="Main">
      <div className="nav-section">Play</div>
      <Link href="/" className={`nav-item ${active === "home" ? "active" : ""}`}>
        <span className="nav-icon"><Icon name="home" /></span>Home
      </Link>
      <Link href="/quests" className={`nav-item ${active === "quests" ? "active" : ""}`}>
        <span className="nav-icon"><Icon name="quest" /></span>Quests
        {questCount > 0 && <span className="nav-badge hot">{questCount}</span>}
      </Link>
      <Link href="/leaderboard" className={`nav-item ${active === "leaderboard" ? "active" : ""}`}>
        <span className="nav-icon"><Icon name="trophy" /></span>Leaderboard
      </Link>
      <Link href="/gaming" className={`nav-item ${active === "gaming" ? "active" : ""}`}>
        <span className="nav-icon"><Icon name="target" /></span>Gaming Ops
      </Link>
       <Link href="#" className="nav-item">
         <span className="nav-icon"><Icon name="streams" /></span>Live Streams
       </Link>

       <div className="nav-section">Social</div>
       <Link href="#" className="nav-item">
         <span className="nav-icon"><Icon name="friends" /></span>Squad
       </Link>
       <Link href="#" className="nav-item">
         <span className="nav-icon"><Icon name="feed" /></span>Activity
       </Link>
       <Link href="#" className="nav-item">
         <span className="nav-icon"><Icon name="market" /></span>Rewards Shop
       </Link>

       <div className="nav-section">Library</div>
       <Link href="#" className="nav-item">
         <span className="nav-icon"><Icon name="library" /></span>My Quests
       </Link>
        <Link href="#" className="nav-item">
          <span className="nav-icon"><Icon name="chat" /></span>Inbox
        </Link>
    </nav>

    <div className="user-card">
      <div className="avatar">RX</div>
      <div className="user-meta">
        <div className="user-name">Rex Kane</div>
        <div className="user-handle">@rex.kane</div>
      </div>
    </div>
  </aside>
);

interface TopbarProps {
  children?: React.ReactNode;
}

export const Topbar: React.FC<TopbarProps> = ({ children }) => (
  <header className="topbar">
    <div className="search">
      <Icon name="search" size={14} />
      <span>Search quests, players, games…</span>
      <kbd>⌘K</kbd>
    </div>
    <div className="topbar-actions">
      <div className="balance">
        <span className="coin">P</span>
        <span>14,820</span>
      </div>
      <button className="icon-btn" aria-label="Notifications">
        <Icon name="bell" />
        <span className="dot-pulse" />
      </button>
      {children}
    </div>
  </header>
);
