import { Sidebar, Topbar, Brand, Icon } from "@/components/arcade/shell";

const quests = [
  {
    id: "q-001",
    game: "Valoraxis",
    gameClass: "g-valor",
    gameAbbr: "VX",
    title: "First Blood Streak",
    sub: "Open with a kill in 5 ranked matches this week.",
    current: 3,
    total: 5,
    unit: "matches",
    reward: 850,
    timer: "4d 12h",
    flag: "NEW",
    type: "challenge",
  },
  {
    id: "q-002",
    game: "Rift League",
    gameClass: "g-rift",
    gameAbbr: "RL",
    title: "Watch and Predict: NRG vs Phantom",
    sub: "Catch the live broadcast and call the winner.",
    current: 0,
    total: 1,
    unit: "predictions",
    reward: 400,
    timer: "Live in 1h",
    flag: "LIVE",
    type: "predict",
  },
  {
    id: "q-003",
    game: "Axis Tactics",
    gameClass: "g-axis",
    gameAbbr: "AT",
    title: "Survey the Battlefield",
    sub: "Complete one full match without dying in the first round.",
    current: 1,
    total: 1,
    unit: "matches",
    reward: 200,
    timer: "2d 4h",
    flag: "CLAIM",
    type: "challenge",
    claimable: true,
  },
];

export default function QuestsPage() {
  return (
    <main className="shell">
      <Sidebar active="quests" questCount={quests.length} />
      <div className="main-content">
        <Topbar>
          <Brand />
        </Topbar>

        <section className="hero-panel">
          <div className="eyebrow">Live.Play / static prototype</div>
          <h1>Quests</h1>
          <p className="hero-copy">
            Live missions across your favorite games. Earn Pulse, climb tiers, and unlock drops.
          </p>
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
        </section>

        <div className="quest-grid cozy">
          {quests.map((quest) => {
            const pct = Math.round((quest.current / quest.total) * 100);
            const flagClass = quest.flag === "LIVE" ? "live" : quest.flag === "NEW" ? "new" : quest.flag === "CLAIM" ? "" : quest.flag.toLowerCase();

            return (
              <article className="quest" key={quest.id}>
                <div className="quest-head">
                  <div className="quest-game">
                    <span className={`game-thumb ${quest.gameClass}`}>{quest.gameAbbr}</span>
                    <span>{quest.game}</span>
                  </div>
                  {quest.flag && (
                    <span className={`quest-flag ${flagClass}`}>
                      {quest.flag === "LIVE" && <span className="live-dot" />}
                      {quest.flag}
                    </span>
                  )}
                </div>
                <h2 className="quest-title">{quest.title}</h2>
                <p className="quest-sub">{quest.sub}</p>
                <div className="progress-block">
                  <div className="progress-meta">
                    <span>
                      {quest.current} / {quest.total} {quest.unit}
                    </span>
                    <span className="pct">{pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="quest-foot">
                  <div>
                    <div className="reward"><span className="coin">P</span>+{quest.reward}</div>
                    <div className="timer">{quest.timer}</div>
                  </div>
                  <button className={`quest-cta ${quest.claimable ? "claimable" : ""}`}>
                    {quest.claimable ? "Claim" : quest.type === "watch" ? "Watch" : quest.type === "predict" ? "Predict" : "Play"}
                    <Icon name="chevron" size={12} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
