/* Quest Hub page */

const QuestCard = ({ q }) => {
  const pct = Math.round((q.progress.current / q.progress.total) * 100);
  const fillClass = q.tier === 'hot' ? 'hot' : q.tier === 'watch' ? 'info' : '';
  return (
    <article className="quest" data-tier={q.tier}>
      <div className="quest-head">
        <div className="quest-game">
          <span className={`game-thumb ${q.gameClass}`}>{q.gameAbbr}</span>
          <span>{q.game}</span>
        </div>
        {q.flag && (
          <span className={`quest-flag ${q.flag === 'LIVE' ? 'live' : q.flag === 'NEW' ? 'new' : q.flag === 'STREAK' ? 'ending' : ''}`}>
            {q.flag === 'LIVE' && <span style={{display:'inline-block',width:5,height:5,borderRadius:'50%',background:'currentColor',marginRight:5,verticalAlign:'middle'}} />}
            {q.flag}
          </span>
        )}
      </div>
      <h3 className="quest-title">{q.title}</h3>
      <p className="quest-sub">{q.sub}</p>

      <div className="progress-block">
        <div className="progress-meta">
          <span>{q.progress.current} / {q.progress.total} {q.progress.unit}</span>
          <span className="pct">{pct}%</span>
        </div>
        <div className="progress-bar">
          <div className={`progress-fill ${fillClass}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="quest-foot">
        <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
          <div className="reward">
            <span className="coin">P</span>
            +{q.reward.toLocaleString()}
          </div>
          <div className="timer">{q.timer}</div>
        </div>
        <button className={`quest-cta ${q.claimable ? 'claimable' : ''}`}>
          {q.claimable ? 'Claim' : (q.type === 'watch' ? 'Watch' : q.type === 'predict' ? 'Predict' : 'Play')}
          <Icon name="chevron" size={12} />
        </button>
      </div>
    </article>
  );
};

const FILTERS = [
  { id: 'all',       label: 'All quests' },
  { id: 'challenge', label: 'Challenges' },
  { id: 'watch',     label: 'Watch & earn' },
  { id: 'predict',   label: 'Predictions' },
  { id: 'social',    label: 'Social' },
  { id: 'streak',    label: 'Streaks' },
];

const TABS = [
  { id: 'active',    label: 'Active', count: 9 },
  { id: 'available', label: 'Available', count: 24 },
  { id: 'completed', label: 'Completed', count: 142 },
  { id: 'expired',   label: 'Expired', count: 8 },
];

const QuestPage = () => {
  const [tweaks, setTweak] = useTweaks({
    accentHue: 195,
    density: 'cozy',
    showFeatured: true,
    quickClaim: false,
  });
  const [tab, setTab] = React.useState('active');
  const [filter, setFilter] = React.useState('all');

  // accent hue tweak
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', `oklch(0.90 0.20 ${tweaks.accentHue})`);
    document.documentElement.style.setProperty('--accent-ink', `oklch(0.10 0.05 ${tweaks.accentHue})`);
  }, [tweaks.accentHue]);

  const visible = QUESTS.filter(q => filter === 'all' ? true : q.type === filter);

  return (
    <div className="app">
      <Sidebar active="quests" />
      <main className="main">
        <Topbar>
          <button className="btn btn-ghost"><Icon name="plus" size={14} /> Invite</button>
        </Topbar>

        <div className="page-head">
          <div>
            <h1 className="page-title">Quests</h1>
            <p className="page-sub">Live missions across your favorite games. Earn Pulse, climb tiers, unlock drops.</p>
          </div>
          <div className="page-meta">
            <div className="metric">
              <span className="metric-label">Active</span>
              <span className="metric-value">9</span>
            </div>
            <div className="metric">
              <span className="metric-label">This week</span>
              <span className="metric-value accent">+4,820 P</span>
            </div>
            <div className="metric">
              <span className="metric-label">Streak</span>
              <span className="metric-value">5 d</span>
            </div>
          </div>
        </div>

        {tweaks.showFeatured && (
          <section className="featured">
            <div className="featured-main">
              <div className="featured-bg" />
              <div className="featured-content">
                <div className="featured-tag">
                  <span className="live-dot" />
                  Featured event · ends in 3d 12h
                </div>
                <h2 className="featured-title">Spring Showdown: Win 10 ranked, claim a Diamond skin drop.</h2>
                <p className="featured-desc">Ten ranked wins across any partnered title this week unlocks a guaranteed Diamond-tier cosmetic and 5,000 Pulse. Stack with daily quests for a 1.5× multiplier.</p>
                <div className="featured-row">
                  <button className="btn btn-primary">
                    <Icon name="play" size={12} /> Join event
                  </button>
                  <span className="reward-pill">
                    <Icon name="trophy" size={12} /> 5,000 P + Drop
                  </span>
                  <span className="timer mono">68,420 players competing</span>
                </div>
              </div>
            </div>
            <div className="featured-side">
              <div className="mini-card">
                <span className="label">Daily streak</span>
                <h3>Keep your 5-day streak alive</h3>
                <div className="stat">5 / 7</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '71%' }} /></div>
              </div>
              <div className="mini-card">
                <span className="label">Watch & earn</span>
                <h3>42 / 60 minutes today</h3>
                <div className="stat" style={{ color: 'var(--info)' }}>+250 P</div>
                <button className="btn btn-ghost" style={{ alignSelf: 'flex-start', height: 32, padding: '0 12px', fontSize: 12 }}>
                  <Icon name="streams" size={12} /> Open streams
                </button>
              </div>
            </div>
          </section>
        )}

        <div className="tabs">
          {TABS.map(t => (
            <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
              {t.label}
              <span className="count">{t.count}</span>
            </button>
          ))}
        </div>

        <div className="filter-row">
          {FILTERS.map(f => (
            <button key={f.id} className={`chip ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>
              <span className="dot" /> {f.label}
            </button>
          ))}
          <div className="filter-spacer" />
          <span className="sort">Sort by <strong>Reward ↓</strong></span>
          <button className="chip"><Icon name="filter" size={12} /> Filters</button>
        </div>

        <div className={`quest-grid ${tweaks.density}`}>
          {visible.map(q => <QuestCard key={q.id} q={tweaks.quickClaim ? { ...q, claimable: q.progress.current === q.progress.total } : q} />)}
        </div>
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Accent">
          <TweakSlider label="Hue" value={tweaks.accentHue} onChange={v => setTweak('accentHue', v)} min={0} max={360} step={5} />
        </TweakSection>
        <TweakSection title="Layout">
          <TweakRadio label="Density" value={tweaks.density} onChange={v => setTweak('density', v)} options={[
            { value: 'dense', label: 'Dense' },
            { value: 'cozy',  label: 'Cozy'  },
            { value: '',      label: 'Default' },
          ]} />
          <TweakToggle label="Show featured banner" value={tweaks.showFeatured} onChange={v => setTweak('showFeatured', v)} />
          <TweakToggle label="Quick-claim mode" value={tweaks.quickClaim} onChange={v => setTweak('quickClaim', v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<QuestPage />);
