/* Leaderboard page */

const Sparkline = ({ data, color = 'currentColor' }) => {
  const w = 80, h = 22;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <svg className="lb-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Avatar = ({ name, hue }) => {
  const initials = name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="lb-avatar" style={{ background: `linear-gradient(135deg, oklch(0.7 0.15 ${hue}), oklch(0.45 0.12 ${(hue + 60) % 360}))` }}>
      {initials}
    </div>
  );
};

const Delta = ({ delta }) => {
  if (delta === 0) return <span className="lb-delta same">—</span>;
  if (delta > 0) return <span className="lb-delta up">▲ {delta}</span>;
  return <span className="lb-delta down">▼ {Math.abs(delta)}</span>;
};

const LBRow = ({ p }) => (
  <tr className={p.isYou ? 'you' : ''}>
    <td>
      <span className={`lb-rank ${p.rank <= 3 ? 'top' : ''}`}>
        {p.rank <= 3 && <Icon name="crown" size={12} />}
        {p.rank}
      </span>
    </td>
    <td>
      <div className="lb-player">
        <Avatar name={p.name} hue={p.avatarHue} />
        <div>
          <div className="lb-name">
            {p.name}
            {p.isYou && <span className="you-pill">You</span>}
          </div>
          <div className="lb-handle">{p.handle} · {p.country}</div>
        </div>
      </div>
    </td>
    <td>
      <span className={`lb-tier t-${p.tier}`}>
        <span className="swatch" />
        {p.tier}
      </span>
    </td>
    <td className="num">
      <Sparkline data={p.spark} color={p.delta > 0 ? 'var(--accent)' : p.delta < 0 ? 'var(--hot)' : 'var(--fg-3)'} />
    </td>
    <td className="num"><Delta delta={p.delta} /></td>
    <td className="num" style={{ fontWeight: 600 }}>{p.score.toLocaleString()}</td>
  </tr>
);

const Podium = ({ p, place }) => {
  const tagMap = { 1: 'CHAMPION', 2: 'RUNNER-UP', 3: 'BRONZE' };
  return (
    <div className={`podium p${place}`}>
      <span className="rank-badge mono">#{p.rank}</span>
      <span className={`delta ${p.delta > 0 ? '' : p.delta < 0 ? 'down' : 'same'}`}>
        {p.delta === 0 ? '— same' : p.delta > 0 ? `▲ ${p.delta}` : `▼ ${Math.abs(p.delta)}`}
      </span>
      <div className="rank-medal">{place}</div>
      <div className="player-tag">{tagMap[place]}</div>
      <div>
        <div className="player-name">{p.name}</div>
        <div className="player-handle">{p.handle}</div>
      </div>
      <div className="player-score">
        {p.score.toLocaleString()}<span className="unit">P</span>
      </div>
    </div>
  );
};

const SCOPE_TABS = [
  { id: 'global',  label: 'Global' },
  { id: 'friends', label: 'Friends' },
  { id: 'region',  label: 'Region' },
  { id: 'tier',    label: 'My tier' },
];

const PERIOD_TABS = [
  { id: 'daily',  label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'season', label: 'Season' },
  { id: 'all',    label: 'All-time' },
];

const GAMES = [
  { id: 'all',     label: 'All games' },
  { id: 'valor',   label: 'Valoraxis' },
  { id: 'rift',    label: 'Rift League' },
  { id: 'axis',    label: 'Axis Tactics' },
  { id: 'drift',   label: 'Drift Royale' },
  { id: 'titan',   label: 'Titan Forge' },
  { id: 'paragon', label: 'Paragon Arena' },
];

const LeaderboardPage = () => {
  const [tweaks, setTweak] = useTweaks({
    accentHue: 195,
    density: 'cozy',
    showSparklines: true,
    podiumStyle: 'medals',
  });
  const [scope, setScope]   = React.useState('global');
  const [period, setPeriod] = React.useState('weekly');
  const [game, setGame]     = React.useState('all');

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', `oklch(0.90 0.20 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty('--accent-ink', `oklch(0.10 0.05 ${tweaks.accentHue})`);
  }, [tweaks.accentHue]);

  const top3 = PLAYERS.slice(0, 3);
  const rest = PLAYERS.slice(3);

  return (
    <div className="app">
      <Sidebar active="leaderboard" />
      <main className="main">
        <Topbar>
          <button className="btn btn-primary"><Icon name="bolt" size={14} /> Boost rank</button>
        </Topbar>

        <div className="page-head">
          <div>
            <h1 className="page-title">Leaderboard</h1>
            <p className="page-sub">Weekly Pulse standings · Season 7 · resets in 3d 12h 04m</p>
          </div>
          <div className="page-meta">
            <div className="metric">
              <span className="metric-label">Your rank</span>
              <span className="metric-value">#247</span>
            </div>
            <div className="metric">
              <span className="metric-label">Movement</span>
              <span className="metric-value accent">▲ 65</span>
            </div>
            <div className="metric">
              <span className="metric-label">Pulse / wk</span>
              <span className="metric-value">38,940</span>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total players</span>
            <span className="stat-num">412,084</span>
            <span className="stat-trend">▲ 8.2% wow</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active this week</span>
            <span className="stat-num">182,490</span>
            <span className="stat-trend">▲ 4.1% wow</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pulse distributed</span>
            <span className="stat-num">14.2M</span>
            <span className="stat-trend">▲ 12.8% wow</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Top tier cutoff</span>
            <span className="stat-num">102,400 P</span>
            <span className="stat-trend down">▼ 1.4% wow</span>
          </div>
        </div>

        <div className="tabs">
          {SCOPE_TABS.map(t => (
            <button key={t.id} className={`tab ${scope === t.id ? 'active' : ''}`} onClick={() => setScope(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="filter-row">
          {PERIOD_TABS.map(p => (
            <button key={p.id} className={`chip ${period === p.id ? 'active' : ''}`} onClick={() => setPeriod(p.id)}>
              <span className="dot" /> {p.label}
            </button>
          ))}
          <div className="filter-spacer" />
          {GAMES.slice(0, 4).map(g => (
            <button key={g.id} className={`chip ${game === g.id ? 'active' : ''}`} onClick={() => setGame(g.id)}>
              {g.label}
            </button>
          ))}
          <button className="chip"><Icon name="chevron" size={12} /> More</button>
        </div>

        <section className="lb-hero">
          {/* Render order: 2nd, 1st (taller), 3rd to mimic podium */}
          <Podium p={top3[1]} place={2} />
          <Podium p={top3[0]} place={1} />
          <Podium p={top3[2]} place={3} />
        </section>

        <div className="lb-table-wrap">
          <table className="lb-table">
            <thead>
              <tr>
                <th style={{ width: 60 }}>Rank</th>
                <th>Player</th>
                <th style={{ width: 120 }}>Tier</th>
                <th className="num" style={{ width: 100 }}>{tweaks.showSparklines ? 'Trend' : ''}</th>
                <th className="num" style={{ width: 70 }}>Δ</th>
                <th className="num" style={{ width: 120 }}>Pulse</th>
              </tr>
            </thead>
            <tbody>
              {rest.map(p => <LBRow key={p.rank} p={p} />)}
              <tr className="lb-gap">
                <td colSpan="6">· · · 231 players · · ·</td>
              </tr>
              <LBRow p={YOU_ROW} />
              <LBRow p={{ rank: 248, prevRank: 250, name: 'Rune Park',  handle: '@rune.p',   score: 38720, tier: 'silver', country: 'KR', delta: 2,  spark:[6,8,10,12,14,16,18,22,28,34], avatarHue: 280 }} />
              <LBRow p={{ rank: 249, prevRank: 244, name: 'Marlo',      handle: '@marlo.m',  score: 38510, tier: 'silver', country: 'ES', delta: -5, spark:[20,22,20,18,16,14,12,10,8,6],  avatarHue: 60 }} />
              <LBRow p={{ rank: 250, prevRank: 251, name: 'Tessera',    handle: '@tessera',  score: 38180, tier: 'silver', country: 'FI', delta: 1,  spark:[8,10,12,12,14,14,16,18,20,22], avatarHue: 200 }} />
            </tbody>
          </table>
        </div>

        <div className="you-card">
          <Avatar name="Rex Kane" hue={130} />
          <div style={{ display:'flex', flexDirection:'column' }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>You're <span style={{ color:'var(--accent)' }}>1,460 Pulse</span> from rank #240</div>
            <div className="mono" style={{ fontSize: 12, color:'var(--fg-3)' }}>Finish 2 active quests to break the gap before reset.</div>
          </div>
          <div style={{ marginLeft:'auto', display:'flex', gap: 10 }}>
            <a href="quests.html" className="btn btn-ghost"><Icon name="quest" size={14} /> Open quests</a>
            <button className="btn btn-primary"><Icon name="target" size={14} /> Track player</button>
          </div>
        </div>
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Accent">
          <TweakSlider label="Hue" value={tweaks.accentHue} onChange={v => setTweak('accentHue', v)} min={0} max={360} step={5} />
        </TweakSection>
        <TweakSection title="Display">
          <TweakToggle label="Show trend sparklines" value={tweaks.showSparklines} onChange={v => setTweak('showSparklines', v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LeaderboardPage />);
