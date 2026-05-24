import { useState, useEffect } from 'react';

const NAMES = ['codemaster99', 'bfs_queen', 'ps_warrior', 'algo_ace', 'runtime_err', 'stack_overflow', 'binary_bro'];
const COLORS = ['#9d4edd', '#00d4ff', '#f0a500', '#00ff88', '#ff3366', '#00d4ff', '#9d4edd'];

// Blip positions scattered around the radar
const BLIP_POSITIONS = [
  { top: '22%', left: '58%' },
  { top: '60%', left: '75%' },
  { top: '70%', left: '35%' },
  { top: '30%', left: '25%' },
  { top: '50%', left: '20%' },
  { top: '20%', left: '45%' },
  { top: '75%', left: '60%' },
];

export default function QueueScreen({ onCancel, onFound }) {
  const [players, setPlayers] = useState([{ name: 'jinyoung', color: '#f0a500' }]);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (players.length >= 6) {
      const t = setTimeout(onFound, 1200);
      return () => clearTimeout(t);
    }
    const interval = setInterval(() => {
      setPlayers(prev => {
        if (prev.length >= 6) return prev;
        const idx = prev.length;
        return [...prev, { name: NAMES[idx - 1], color: COLORS[idx - 1] }];
      });
    }, 1800);
    return () => clearInterval(interval);
  }, [players.length, onFound]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="queue-screen">
      <p className="queue-title">매칭 탐색 중</p>

      {/* Radar */}
      <div className="queue-radar">
        <div className="radar-ring" />
        <div className="radar-ring" />
        <div className="radar-ring" />
        <div
          className="radar-sweep"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '130px',
            height: '130px',
            transformOrigin: '0 0',
            background: 'conic-gradient(from 0deg, transparent 70%, rgba(0,212,255,0.25) 100%)',
            animation: 'sweep 2s linear infinite',
          }}
        />
        {players.slice(1).map((p, i) => (
          <div
            key={p.name}
            className="radar-blip"
            style={{
              position: 'absolute',
              top: BLIP_POSITIONS[i].top,
              left: BLIP_POSITIONS[i].left,
              background: p.color,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        ))}
        <div className="radar-center">👤</div>
      </div>

      {/* Count */}
      <div className="queue-info">
        <div className="queue-count">
          {players.length}<span> / 6</span>
        </div>
        <div className="queue-label">플레이어 매칭됨</div>
        <div className="queue-time">{fmt(seconds)}</div>
      </div>

      {/* Slots */}
      <div className="player-slots">
        {Array.from({ length: 6 }).map((_, i) => {
          const p = players[i];
          return (
            <div
              key={i}
              className={`player-slot${p ? ' filled' : ''}`}
              style={p ? { borderColor: p.color, boxShadow: `0 0 12px ${p.color}55`, background: p.color + '22', color: p.color } : {}}
            >
              {p ? p.name[0].toUpperCase() : '?'}
            </div>
          );
        })}
      </div>

      {players.length >= 6 && (
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 14,
          letterSpacing: 3,
          color: 'var(--accent-green)',
          animation: 'pulse 0.5s infinite',
        }}>
          매칭 완료! 게임 시작...
        </div>
      )}

      <button className="btn-cancel" onClick={onCancel}>취소</button>
    </div>
  );
}
