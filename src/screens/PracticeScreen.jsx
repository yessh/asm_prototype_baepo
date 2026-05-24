const TIERS = {
  bronze:   { label: '브론즈',   color: '#cd7f32', bg: 'rgba(205,127,50,0.15)',  border: 'rgba(205,127,50,0.4)'  },
  silver:   { label: '실버',     color: '#c0c0c0', bg: 'rgba(192,192,192,0.12)', border: 'rgba(192,192,192,0.35)' },
  gold:     { label: '골드',     color: '#f0a500', bg: 'rgba(240,165,0,0.15)',   border: 'rgba(240,165,0,0.4)'   },
  platinum: { label: '플래티넘', color: '#4fc3f7', bg: 'rgba(79,195,247,0.15)',  border: 'rgba(79,195,247,0.4)'  },
  diamond:  { label: '다이아',   color: '#b388ff', bg: 'rgba(179,136,255,0.15)', border: 'rgba(179,136,255,0.4)' },
  master:   { label: '마스터',   color: '#ff4081', bg: 'rgba(255,64,129,0.15)',  border: 'rgba(255,64,129,0.4)'  },
};

const PROBLEMS = [
  { id: 'P-001', title: '두 수의 합',              tier: 'bronze',   tags: ['배열', '해시맵'],      solveRate: 82, avgTime: '12분' },
  { id: 'P-002', title: '최대 부분 수열 합',        tier: 'silver',   tags: ['DP'],                 solveRate: 54, avgTime: '28분' },
  { id: 'P-003', title: '섬의 개수',               tier: 'silver',   tags: ['BFS', 'DFS'],         solveRate: 61, avgTime: '22분' },
  { id: 'P-004', title: '가장 긴 증가 부분 수열',   tier: 'gold',     tags: ['DP', '이분탐색'],     solveRate: 47, avgTime: '35분' },
  { id: 'P-005', title: '최소 신장 트리',           tier: 'gold',     tags: ['그래프', '크루스칼'],  solveRate: 31, avgTime: '48분' },
  { id: 'P-006', title: '피보나치 수',              tier: 'bronze',   tags: ['DP', '수학'],         solveRate: 91, avgTime: '8분'  },
  { id: 'P-007', title: '균형 이진 트리 검사',      tier: 'gold',     tags: ['트리', '재귀'],       solveRate: 58, avgTime: '25분' },
  { id: 'P-008', title: '네트워크 플로우',          tier: 'platinum', tags: ['그래프', '최대유량'],  solveRate: 19, avgTime: '65분' },
  { id: 'P-009', title: '문자열 압축',              tier: 'silver',   tags: ['문자열'],             solveRate: 76, avgTime: '15분' },
  { id: 'P-010', title: '외판원 순회',              tier: 'diamond',  tags: ['DP', '비트마스킹'],   solveRate: 23, avgTime: '70분' },
];

export default function PracticeScreen({ onSelect, onBack }) {
  return (
    <div className="practice-page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <div className="practice-inner">
        <div className="practice-header">
          <div>
            <p className="hero-eyebrow">practice mode · no rank change</p>
            <h2 className="tier-select-title">문제 선택</h2>
            <p className="tier-select-sub">풀고 싶은 문제를 선택하세요. 랭크에 영향을 주지 않습니다.</p>
          </div>
          <button className="btn-tier-back" onClick={onBack} style={{ alignSelf: 'flex-start' }}>뒤로</button>
        </div>

        <table className="problem-list-table">
          <thead>
            <tr>
              <th>#</th>
              <th>제목</th>
              <th>난이도</th>
              <th>태그</th>
              <th>정답률</th>
              <th>평균 풀이 시간</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {PROBLEMS.map(p => {
              const t = TIERS[p.tier];
              return (
                <tr key={p.id} className="problem-row" onClick={() => onSelect(p)}>
                  <td className="prob-id">{p.id}</td>
                  <td className="prob-title">{p.title}</td>
                  <td>
                    <span
                      className="difficulty-badge"
                      style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}` }}
                    >
                      {t.label}
                    </span>
                  </td>
                  <td className="prob-tags">
                    {p.tags.map(tag => <span key={tag} className="prob-tag">{tag}</span>)}
                  </td>
                  <td className="prob-rate">
                    <div className="rate-bar-wrap">
                      <div className="rate-bar" style={{ width: `${p.solveRate}%`, background: t.color }} />
                      <span>{p.solveRate}%</span>
                    </div>
                  </td>
                  <td className="prob-time">{p.avgTime}</td>
                  <td>
                    <button className="btn-pick" onClick={e => { e.stopPropagation(); onSelect(p); }}>풀기</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
