import Link from "next/link";
import { Sidebar, Topbar, Brand, Icon } from "@/components/arcade/shell";

const players = [
  { rank: 1, name: "Vexora", handle: "@vexora.gg", score: 184250, tier: "diamond", delta: 0, hue: 130 },
  { rank: 2, name: "Mira Solis", handle: "@mira.s", score: 172480, tier: "diamond", delta: 2, hue: 350 },
  { rank: 3, name: "Kynan", handle: "@kynan.k", score: 168900, tier: "diamond", delta: -1, hue: 240 },
  { rank: 4, name: "NovaPilot", handle: "@novapilot", score: 158430, tier: "plat", delta: -1, hue: 200 },
  { rank: 5, name: "Echo Stride", handle: "@echo.stride", score: 151220, tier: "plat", delta: 2, hue: 90 },
  { rank: 247, name: "Rex Kane", handle: "@rex.kane", score: 38940, tier: "silver", delta: 65, hue: 130 },
];

function Delta({ value }: { value: number }) {
  if (value === 0) return <span className="lb-delta same">same</span>;
  return <span className={`lb-delta ${value > 0 ? "up" : "down"}`}>{value > 0 ? "up" : "down"} {Math.abs(value)}</span>;
}

export default function LeaderboardPage() {
  const top3 = players.slice(0, 3);
  const rest = players.slice(3);

  return (
    <main className="shell">
      <Sidebar active="leaderboard" />
      <div className="main-content">
        <Topbar>
          <Brand />
        </Topbar>

        <section className="hero-panel">
          <div className="eyebrow">Live.Play / static prototype</div>
          <h1>Leaderboard</h1>
          <p className="hero-copy">Weekly Pulse standings. Season 7 resets in 3d 12h 04m.</p>
          <div className="stats-grid">
            <div className="stat-card"><span className="stat-label">Total players</span><span className="stat-num">412,084</span></div>
            <div className="stat-card"><span className="stat-label">Active this week</span><span className="stat-num">182,490</span></div>
            <div className="stat-card"><span className="stat-label">Pulse distributed</span><span className="stat-num">14.2M</span></div>
          </div>
        </section>

        <section className="lb-hero">
          {top3.map((player) => (
            <div className={`podium p${player.rank}`} key={player.rank}>
              <span className="rank-badge mono">#{player.rank}</span>
              <div className="rank-medal">{player.rank}</div>
              <div className="player-tag">TOP PLAYER</div>
              <div>
                <div className="player-name">{player.name}</div>
                <div className="player-handle">{player.handle}</div>
              </div>
              <div className="player-score">{player.score.toLocaleString()}<span className="unit">P</span></div>
            </div>
          ))}
        </section>

        <div className="lb-table-wrap">
          <table className="lb-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Tier</th>
                <th className="num">Delta</th>
                <th className="num">Pulse</th>
              </tr>
            </thead>
            <tbody>
              {rest.map((player) => (
                <tr className={player.rank === 247 ? "you" : ""} key={player.rank}>
                  <td><span className="lb-rank">{player.rank}</span></td>
                  <td>
                    <div className="lb-player">
                      <div className="lb-avatar" style={{ background: `oklch(0.7 0.15 ${player.hue})` }}>{player.name.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <div className="lb-name">{player.name}</div>
                        <div className="lb-handle">{player.handle}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`lb-tier t-${player.tier}`}><span className="swatch" />{player.tier}</span></td>
                  <td className="num"><Delta value={player.delta} /></td>
                  <td className="num">{player.score.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="you-card">
          <Icon name="target" />
          <div>Finish 2 active quests to break into rank #240.</div>
          <Link href="/quests" className="btn btn-ghost">Open quests</Link>
        </div>
      </div>
    </main>
  );
}
