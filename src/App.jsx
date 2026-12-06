import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { COUNTRIES, getCountryPairGoods, STEP_GUIDES } from './data/gameData';
import Step1SelectCountries from './components/Step1SelectCountries';
import Step2ExploreGoods from './components/Step2ExploreGoods';
import Step3Exchange from './components/Step3Exchange';
import Step4Summary from './components/Step4Summary';
import Step5Quiz from './components/Step5Quiz';

const STEPS = [
  { num: 1, title: '나라 선택', emoji: '🗺️' },
  { num: 2, title: '생산 능력 비교', emoji: '📊' },
  { num: 3, title: '무역하기', emoji: '🤝' },
  { num: 4, title: '결과 분석', emoji: '📋' },
  { num: 5, title: '퀴즈·정리', emoji: '🏆' },
];

function buildInitialInventory(goodsList) {
  const inv = {};
  goodsList.forEach(({ itemId, count }) => {
    inv[itemId] = count;
  });
  return inv;
}

export default function App() {
  const [step, setStep] = useState(1);
  const [myCountryId, setMyCountryId] = useState('sun');
  const [neighborCountryId, setNeighborCountryId] = useState('snow');

  const myCountry = useMemo(
    () => COUNTRIES.find((c) => c.id === myCountryId) || COUNTRIES[0],
    [myCountryId]
  );
  const neighborCountry = useMemo(
    () => COUNTRIES.find((c) => c.id === neighborCountryId) || COUNTRIES[1],
    [neighborCountryId]
  );

  const pairGoods = useMemo(
    () => getCountryPairGoods(myCountry, neighborCountry),
    [myCountry, neighborCountry]
  );

  const [myInventory, setMyInventory] = useState(() =>
    buildInitialInventory(pairGoods.myGoods)
  );
  const [neighborInventory, setNeighborInventory] = useState(() =>
    buildInitialInventory(pairGoods.neighborGoods)
  );
  const [exchangeHistory, setExchangeHistory] = useState([]);

  const resetInventoriesForPair = (nextMyId, nextNeighborId) => {
    const c1 = COUNTRIES.find((c) => c.id === nextMyId) || COUNTRIES[0];
    const c2 = COUNTRIES.find((c) => c.id === nextNeighborId) || COUNTRIES[1];
    const goods = getCountryPairGoods(c1, c2);
    setMyInventory(buildInitialInventory(goods.myGoods));
    setNeighborInventory(buildInitialInventory(goods.neighborGoods));
    setExchangeHistory([]);
  };

  const handleSelectMyCountry = (id) => {
    setMyCountryId(id);
    resetInventoriesForPair(id, neighborCountryId);
  };

  const handleSelectNeighborCountry = (id) => {
    setNeighborCountryId(id);
    resetInventoriesForPair(myCountryId, id);
  };

  const handleSelectPair = (nextMyId, nextNeighborId) => {
    setMyCountryId(nextMyId);
    setNeighborCountryId(nextNeighborId);
    resetInventoriesForPair(nextMyId, nextNeighborId);
  };

  const handleExecuteExchange = (giveItemId, wantItemId, qty) => {
    setMyInventory((prev) => {
      const next = { ...prev };
      next[giveItemId] = Math.max(0, (next[giveItemId] || 0) - qty);
      if (next[giveItemId] === 0) delete next[giveItemId];
      next[wantItemId] = (next[wantItemId] || 0) + qty;
      return next;
    });

    setNeighborInventory((prev) => {
      const next = { ...prev };
      next[wantItemId] = Math.max(0, (next[wantItemId] || 0) - qty);
      if (next[wantItemId] === 0) delete next[wantItemId];
      next[giveItemId] = (next[giveItemId] || 0) + qty;
      return next;
    });

    setExchangeHistory((prev) => [...prev, { giveItemId, wantItemId, qty }]);
  };

  const handleRestart = () => {
    setMyCountryId('sun');
    setNeighborCountryId('snow');
    resetInventoriesForPair('sun', 'snow');
    setStep(1);
  };

  const initialMyInventory = useMemo(
    () => buildInitialInventory(pairGoods.myGoods),
    [pairGoods]
  );

  const initialNeighborInventory = useMemo(
    () => buildInitialInventory(pairGoods.neighborGoods),
    [pairGoods]
  );

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="container header-inner">
          <div className="brand-box">
            <div className="brand-logo" aria-hidden="true">
              🌍
            </div>
            <div>
              <h1 className="brand-title font-display">
                월드 트레이더 - 우리나라와 이웃나라의 즐거운 교환 여행
              </h1>
              <p className="brand-sub">
                나라별 생산 능력을 비교하고 무역하며 배우는 초등 6학년 사회 탐구 게임
              </p>
            </div>
          </div>

          <button type="button" className="btn-soft btn-sm" onClick={handleRestart}>
            <RotateCcw size={15} /> 처음부터 다시하기
          </button>
        </div>
      </header>

      {/* 5단계 진행 표시 */}
      <nav className="stepper-wrap" aria-label="게임 단계">
        <div className="container stepper-5">
          {STEPS.map((s) => {
            const isActive = step === s.num;
            const isDone = step > s.num;
            const canClick = s.num <= 3 || exchangeHistory.length > 0 || s.num <= step;
            return (
              <button
                key={s.num}
                type="button"
                disabled={!canClick}
                className={`step-pill ${isActive ? 'active' : isDone ? 'done' : ''}`}
                onClick={() => canClick && setStep(s.num)}
              >
                <span className="step-emoji">{isDone ? '✅' : s.emoji}</span>
                <div className="step-text-wrap">
                  <span className="step-tag">STEP {s.num}</span>
                  <span className="step-label">{s.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="main-content">
        <div className="container">
          <div className="guide-banner">
            <span style={{ fontSize: '1.35rem' }}>🎈</span>
            <span>{STEP_GUIDES[step]}</span>
          </div>

          {step === 1 && (
            <Step1SelectCountries
              myCountryId={myCountryId}
              neighborCountryId={neighborCountryId}
              onSelectMyCountry={handleSelectMyCountry}
              onSelectNeighborCountry={handleSelectNeighborCountry}
              onSelectPair={handleSelectPair}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <Step2ExploreGoods
              myCountry={myCountry}
              neighborCountry={neighborCountry}
              pairGoods={pairGoods}
              onPrev={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <Step3Exchange
              myCountry={myCountry}
              neighborCountry={neighborCountry}
              pairGoods={pairGoods}
              myInventory={myInventory}
              neighborInventory={neighborInventory}
              exchangeHistory={exchangeHistory}
              onExecuteExchange={handleExecuteExchange}
              onResetExchanges={() =>
                resetInventoriesForPair(myCountryId, neighborCountryId)
              }
              onPrev={() => setStep(2)}
              onNext={() => setStep(4)}
            />
          )}

          {step === 4 && (
            <Step4Summary
              myCountry={myCountry}
              neighborCountry={neighborCountry}
              initialMyInventory={initialMyInventory}
              initialNeighborInventory={initialNeighborInventory}
              myInventory={myInventory}
              neighborInventory={neighborInventory}
              exchangeHistory={exchangeHistory}
              onPrev={() => setStep(3)}
              onNext={() => setStep(5)}
            />
          )}

          {step === 5 && (
            <Step5Quiz
              myCountry={myCountry}
              neighborCountry={neighborCountry}
              exchangeHistory={exchangeHistory}
              onPrev={() => setStep(4)}
              onRestart={handleRestart}
            />
          )}
        </div>
      </main>
    </div>
  );
}
