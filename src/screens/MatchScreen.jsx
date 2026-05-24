import { useState, useEffect, useRef, useCallback } from 'react';

const TOTAL_SECONDS = 30 * 60;

const PROBLEM = {
  id: 'PROB-4821',
  title: '두 수의 합',
  difficulty: 'medium',
  diffLabel: 'MEDIUM',
  body: `정수 배열 nums와 목표값 target이 주어집니다.\n배열에서 두 수를 골라 더했을 때 target이 되는 두 인덱스를 반환하세요.\n각 입력에는 정확히 하나의 정답이 존재하며, 같은 원소를 두 번 사용할 수 없습니다.`,
  examples: [
    { input: 'nums = [2, 7, 11, 15]\ntarget = 9', output: '[0, 1]' },
    { input: 'nums = [3, 2, 4]\ntarget = 6', output: '[1, 2]' },
  ],
  constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', '정확히 하나의 정답만 존재'],
};

const PLAYERS = [
  { name: 'codemaster99', color: '#9d4edd', status: 'solved', solvedAt: '02:14' },
  { name: 'jinyoung', color: '#f0a500', status: 'coding', me: true },
  { name: 'bfs_queen', color: '#00d4ff', status: 'coding' },
  { name: 'ps_warrior', color: '#f0a500', status: 'coding' },
  { name: 'algo_ace', color: '#00ff88', status: 'waiting' },
  { name: 'runtime_err', color: '#ff3366', status: 'waiting' },
];


const DEFAULT_CODE = `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
`;

export default function MatchScreen({ onSubmit }) {
  const [elapsed, setElapsed] = useState(0);
  const [code, setCode] = useState(DEFAULT_CODE);
  const [tcStates, setTcStates] = useState(['idle', 'idle', 'idle']);
  const [players, setPlayers] = useState(PLAYERS);
  const [submitted, setSubmitted] = useState(false);
  const [problemWidth, setProblemWidth] = useState(480);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartWidth = useRef(0);

  const onDividerMouseDown = useCallback((e) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartWidth.current = problemWidth;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, [problemWidth]);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!isDragging.current) return;
      const delta = e.clientX - dragStartX.current;
      const next = Math.min(Math.max(dragStartWidth.current + delta, 280), window.innerWidth - 360);
      setProblemWidth(next);
    };
    const onMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setPlayers(prev =>
        prev.map(p => p.name === 'bfs_queen' ? { ...p, status: 'solved', solvedAt: '04:52' } : p)
      );
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  const fmt = s => {
    const rem = TOTAL_SECONDS - s;
    return `${String(Math.floor(rem / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`;
  };

  const pct = Math.max(0, ((TOTAL_SECONDS - elapsed) / TOTAL_SECONDS) * 100);
  const urgent = elapsed > TOTAL_SECONDS * 0.8;

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    setTcStates(['run', 'idle', 'idle']);
    setTimeout(() => setTcStates(['pass', 'run', 'idle']), 600);
    setTimeout(() => setTcStates(['pass', 'pass', 'run']), 1200);
    setTimeout(() => {
      setTcStates(['pass', 'pass', 'pass']);
      setPlayers(prev => prev.map(p => p.me ? { ...p, status: 'solved', solvedAt: fmt(TOTAL_SECONDS - elapsed) } : p));
      setTimeout(onSubmit, 800);
    }, 1800);
  };

  const solvedPlayers = players.filter(p => p.status === 'solved');

  return (
    <div className="match-screen">
      <div className="match-timer-bar">
        <span className="timer-label">남은 시간</span>
        <span className={`timer-value${urgent ? ' urgent' : ''}`}>{fmt(elapsed)}</span>
        <div className="timer-track">
          <div className="timer-fill" style={{ width: `${pct}%` }} />
        </div>
        <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 11, letterSpacing: 2, color: 'var(--text-secondary)' }}>
          해결 {solvedPlayers.length}/6
        </span>
      </div>

      <div className="match-content">
      <div className="match-problem" style={{ width: problemWidth, minWidth: 280, flexShrink: 0 }}>
        <div className="problem-panel">
          <div className="problem-header">
            <div className="problem-title-wrap">
              <div className="problem-id">{PROBLEM.id}</div>
              <div className="problem-title">{PROBLEM.title}</div>
            </div>
            <span className={`difficulty-badge diff-${PROBLEM.difficulty}`}>{PROBLEM.diffLabel}</span>
          </div>

          <div>
            <div className="problem-section-title">문제</div>
            <div className="problem-body">
              {PROBLEM.body.split('\n').map((line, i) => (
                <p key={i} style={{ marginBottom: line ? 8 : 0 }}>{line}</p>
              ))}
            </div>
          </div>

          <div>
            <div className="problem-section-title">입출력 예제</div>
            <div className="io-examples">
              {PROBLEM.examples.map((ex, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div className="io-box">
                    <div className="io-box-label">입력 {i + 1}</div>
                    <pre>{ex.input}</pre>
                  </div>
                  <div className="io-box">
                    <div className="io-box-label">출력 {i + 1}</div>
                    <pre>{ex.output}</pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="problem-section-title">제한사항</div>
            <ul className="constraints-list">
              {PROBLEM.constraints.map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="panel-divider" onMouseDown={onDividerMouseDown}>
        <div className="panel-divider-handle" />
      </div>

      <div className="match-right">
        <div className="right-panel">
          <div className="code-editor-wrap">
            <textarea
              className="code-editor"
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="submit-area">
            <div className="test-cases">
              {tcStates.map((state, i) => (
                <div className="tc-row" key={i}>
                  <div className={`tc-dot${state !== 'idle' ? ' ' + state : ''}`} />
                  <span>테스트케이스 {i + 1}</span>
                  {state === 'pass' && <span style={{ color: 'var(--accent-green)', marginLeft: 'auto' }}>통과</span>}
                  {state === 'fail' && <span style={{ color: 'var(--accent-red)', marginLeft: 'auto' }}>실패</span>}
                </div>
              ))}
            </div>
            <button className="btn-submit" onClick={handleSubmit} disabled={submitted}>
              {submitted ? '채점 중...' : '제출하기'}
            </button>
          </div>

          <div className="live-scores">
            <div className="live-title">
              <span className="live-dot" />
              LIVE
            </div>
            {players
              .sort((a, b) => {
                const order = { solved: 0, coding: 1, waiting: 2 };
                return order[a.status] - order[b.status];
              })
              .map((p, i) => (
                <div key={p.name} className={`live-row${p.me ? ' me-live' : ''}`}>
                  <span className="live-rank-num">{i + 1}</span>
                  <div className="live-avatar" style={{ background: p.color + '33', color: p.color }}>
                    {p.name[0].toUpperCase()}
                  </div>
                  <span className="live-name">
                    {p.name}
                    {p.me && <span style={{ color: 'var(--accent-gold)', fontSize: 10, marginLeft: 6 }}>YOU</span>}
                  </span>
                  <span className={`live-status status-${p.status}`}>
                    {p.status === 'solved' ? `✓ ${p.solvedAt}` : p.status === 'coding' ? '코딩 중' : '대기'}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      </div>
    </div>
  );
}
