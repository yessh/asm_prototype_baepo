import { useState } from 'react';

const TODAY = new Date();
const pad = n => String(n).padStart(2, '0');
const fmt = h => `${pad(h)}:00`;

const TOURNAMENTS = [
  {
    id: 'T001',
    name: 'Morning Blitz',
    startHour: 9,
    status: 'ended',
    participants: 142,
    maxParticipants: 200,
    tier: 'ALL',
    tierColor: '#00d4ff',
  },
  {
    id: 'T002',
    name: 'Afternoon Open',
    startHour: 14,
    status: 'open',
    participants: 87,
    maxParticipants: 256,
    tier: 'ALL',
    tierColor: '#00d4ff',
  },
  {
    id: 'T003',
    name: 'Gold & Above Cup',
    startHour: 18,
    status: 'open',
    participants: 34,
    maxParticipants: 128,
    tier: 'GOLD+',
    tierColor: '#f0a500',
  },
  {
    id: 'T004',
    name: 'Diamond Championship',
    startHour: 20,
    status: 'upcoming',
    participants: 12,
    maxParticipants: 64,
    tier: 'DIAMOND+',
    tierColor: '#b388ff',
  },
  {
    id: 'T005',
    name: 'Late Night Grind',
    startHour: 23,
    status: 'upcoming',
    participants: 5,
    maxParticipants: 128,
    tier: 'ALL',
    tierColor: '#00d4ff',
  },
];

function statusLabel(status) {
  if (status === 'ended') return { text: '종료', cls: 'ts-ended' };
  if (status === 'open') return { text: '참가 모집 중', cls: 'ts-open' };
  return { text: '예정', cls: 'ts-upcoming' };
}

export default function TournamentScreen({ onBack }) {
  const [registered, setRegistered] = useState({});

  const toggleRegister = id => {
    setRegistered(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const dateStr = `${TODAY.getFullYear()}.${pad(TODAY.getMonth() + 1)}.${pad(TODAY.getDate())}`;

  return (
    <div className="tournament-page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <div className="tournament-inner">
        <p className="hero-eyebrow">competitive programming · tournament</p>
        <h2 className="tournament-title">오늘의 대회</h2>
        <p className="tournament-sub">
          {dateStr} &nbsp;·&nbsp; 5문제 &nbsp;·&nbsp; 동시 시작
        </p>

        <div className="tournament-info-strip">
          <div className="tinfo-item">
            <span className="tinfo-icon">📋</span>
            <span>5문제 출제</span>
          </div>
          <div className="tinfo-sep">·</div>
          <div className="tinfo-item">
            <span className="tinfo-icon">⏱</span>
            <span>정시 동시 시작</span>
          </div>
          <div className="tinfo-sep">·</div>
          <div className="tinfo-item">
            <span className="tinfo-icon">🏆</span>
            <span>순위별 포인트 지급</span>
          </div>
        </div>

        <div className="tournament-list">
          {TOURNAMENTS.map(t => {
            const { text, cls } = statusLabel(t.status);
            const isReg = !!registered[t.id];
            const fillPct = Math.round((t.participants / t.maxParticipants) * 100);

            return (
              <div key={t.id} className={`tournament-card ${t.status === 'ended' ? 'tc-ended' : ''}`}>
                <div className="tc-left">
                  <div className="tc-time">
                    {fmt(t.startHour)}
                  </div>
                  <div className="tc-status-wrap">
                    <span className={`tc-status ${cls}`}>{text}</span>
                  </div>
                </div>

                <div className="tc-center">
                  <div className="tc-name">{t.name}</div>
                  <div className="tc-meta">
                    <span className="tc-tier" style={{ color: t.tierColor, borderColor: t.tierColor + '55', background: t.tierColor + '11' }}>
                      {t.tier}
                    </span>
                    <span className="tc-problems">5문제</span>
                  </div>
                </div>

                <div className="tc-right">
                  <div className="tc-participants">
                    <div className="tc-part-nums">
                      <span className="tc-part-count">{t.participants.toLocaleString()}</span>
                      <span className="tc-part-max">/ {t.maxParticipants}</span>
                      <span className="tc-part-label">명</span>
                    </div>
                    <div className="tc-fill-bar-wrap">
                      <div
                        className="tc-fill-bar"
                        style={{
                          width: `${fillPct}%`,
                          background: fillPct > 80
                            ? 'var(--accent-red)'
                            : fillPct > 50
                            ? 'var(--accent-gold)'
                            : 'var(--accent-green)',
                        }}
                      />
                    </div>
                    <div className="tc-fill-pct">{fillPct}% 참가</div>
                  </div>

                  {t.status !== 'ended' && (
                    <button
                      className={`btn-tournament-join ${isReg ? 'btn-tj-cancel' : ''}`}
                      onClick={() => toggleRegister(t.id)}
                    >
                      {isReg ? '취소' : '참가'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button className="btn-tier-back" onClick={onBack}>뒤로</button>
      </div>
    </div>
  );
}
