const RESULTS = [
  { rank: 1, name: 'codemaster99', color: '#9d4edd', solveTime: '02:14', tc: '3/3', pts: 320 },
  { rank: 2, name: 'bfs_queen', color: '#00d4ff', solveTime: '04:52', tc: '3/3', pts: 240 },
  { rank: 3, name: 'jinyoung', color: '#f0a500', solveTime: '05:30', tc: '3/3', pts: 180, me: true },
  { rank: 4, name: 'ps_warrior', color: '#f0a500', solveTime: '08:11', tc: '2/3', pts: 80 },
  { rank: 5, name: 'algo_ace', color: '#00ff88', solveTime: '—', tc: '0/3', pts: 0 },
  { rank: 6, name: 'runtime_err', color: '#ff3366', solveTime: '—', tc: '0/3', pts: 0 },
];

const ME = RESULTS.find(r => r.me);

const RANK_MSG = {
  1: '완벽한 승리! 최고의 실력을 보여줬습니다.',
  2: '아쉬운 2위! 조금만 더 빨랐다면...',
  3: '3위 달성! 훌륭합니다.',
};

export default function ResultScreen({ onPlayAgain }) {
  const rankClass = ME.rank === 1 ? 'rank-1' : ME.rank === 2 ? 'rank-2' : ME.rank === 3 ? 'rank-3' : 'rank-other';

  return (
    <div className="result-screen">
      <div className="result-header">
        <div className="result-label">최종 순위</div>
        <div className={`result-rank ${rankClass}`}>#{ME.rank}</div>
        <div className="result-message">{RANK_MSG[ME.rank] || `${ME.rank}위로 마쳤습니다.`}</div>
      </div>

      <div className="points-gained">
        <div className="points-label">획득 포인트</div>
        <div className="points-value positive">{ME.pts}</div>
      </div>

      <div className="result-table-wrap">
        <div className="result-table-title">최종 결과</div>
        <table className="result-table">
          <thead>
            <tr>
              <th>순위</th>
              <th>플레이어</th>
              <th>풀이 시간</th>
              <th>테스트케이스</th>
              <th>포인트</th>
            </tr>
          </thead>
          <tbody>
            {RESULTS.map(r => (
              <tr key={r.rank} className={r.me ? 'me-row' : ''}>
                <td className="rank-cell">
                  <span style={{
                    color: r.rank === 1 ? '#ffd700' : r.rank === 2 ? '#c0c0c0' : r.rank === 3 ? '#cd7f32' : 'var(--text-dim)',
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: 16,
                    fontWeight: 700,
                  }}>
                    {r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : `#${r.rank}`}
                  </span>
                </td>
                <td>
                  <div className="player-cell">
                    <div className="lb-avatar" style={{ background: r.color + '33', color: r.color, width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
                      {r.name[0].toUpperCase()}
                    </div>
                    {r.name}
                    {r.me && <span style={{ color: 'var(--accent-gold)', fontSize: 10, marginLeft: 6 }}>YOU</span>}
                  </div>
                </td>
                <td className="solve-time">{r.solveTime}</td>
                <td className="tc-pass">{r.tc}</td>
                <td className="pts-cell">{r.pts > 0 ? `+${r.pts}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="result-actions">
        <button className="btn-again" onClick={onPlayAgain}>다시 매칭</button>
      </div>
    </div>
  );
}
