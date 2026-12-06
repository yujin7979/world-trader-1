import React from 'react';
import { ArrowLeft, ArrowRight, HeartHandshake, Ship, Plane, BookOpenCheck } from 'lucide-react';
import { ITEMS } from '../data/gameData';
import { CountryFlag, CountryMascot } from './CountryArtwork';

function renderItemChips(countsMap) {
  const entries = Object.entries(countsMap).filter(([, cnt]) => cnt > 0);
  if (entries.length === 0) {
    return <span style={{ color: '#94a3b8', fontSize: '0.84rem' }}>없음</span>;
  }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {entries.map(([id, cnt]) => {
        const item = ITEMS[id];
        return (
          <span
            key={id}
            className="bag-pill"
            style={{ background: item.bg, border: `1px solid ${item.border}` }}
          >
            <span>{item.emoji}</span>
            <span>
              {item.shortName} {cnt}개
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function Step4Summary({
  myCountry,
  neighborCountry,
  initialMyInventory,
  initialNeighborInventory,
  myInventory,
  neighborInventory,
  exchangeHistory,
  onPrev,
  onNext,
}) {
  // 수출/수입 합계 계산 (두 나라 관점에서 일관되게 계산)
  const myExported = {};
  const myImported = {};
  const neighborExported = {};
  const neighborImported = {};

  exchangeHistory.forEach(({ giveItemId, wantItemId, qty }) => {
    myExported[giveItemId] = (myExported[giveItemId] || 0) + qty;
    myImported[wantItemId] = (myImported[wantItemId] || 0) + qty;

    neighborExported[wantItemId] = (neighborExported[wantItemId] || 0) + qty;
    neighborImported[giveItemId] = (neighborImported[giveItemId] || 0) + qty;
  });

  const getNewOrIncreasedText = (initialMap, importedMap, countryName) => {
    const importedIds = Object.keys(importedMap);
    if (importedIds.length === 0) return `${countryName}는 아직 무역을 하지 않았어요.`;
    const parts = importedIds.map((id) => {
      const name = ITEMS[id].shortName;
      const qty = importedMap[id];
      const wasZero = !initialMap[id];
      return wasZero
        ? `무역 전에는 없던 ${name} ${qty}개를 새로 얻었어요`
        : `부족했던 ${name}이 ${qty}개 더 늘었어요`;
    });
    return parts.join(', ') + '.';
  };

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 4. 두 나라 무역 결과 비교 및 분석</h2>
        <p>
          무역하기 전과 후, {myCountry.name}과 {neighborCountry.name}의 물품이 어떻게 달라졌는지 함께 비교해 봐요!
        </p>
      </div>

      {/* 두 나라 나란히 비교표 */}
      <div className="pastel-card" style={{ marginBottom: 18, overflowX: 'auto' }}>
        <table className="compare-table">
          <thead>
            <tr>
              <th style={{ width: '18%' }}>비교 항목</th>
              <th style={{ width: '41%', background: myCountry.theme.bg }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CountryFlag countryId={myCountry.id} size={24} />
                  <span>{myCountry.name} (우리나라)</span>
                </div>
              </th>
              <th style={{ width: '41%', background: neighborCountry.theme.bg }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CountryFlag countryId={neighborCountry.id} size={24} />
                  <span>{neighborCountry.name} (이웃나라)</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>무역 전 물품<br /><span style={{ fontWeight: 500, fontSize: '0.76rem', color: '#64748b' }}>(생산 직후)</span></th>
              <td>{renderItemChips(initialMyInventory)}</td>
              <td>{renderItemChips(initialNeighborInventory)}</td>
            </tr>
            <tr>
              <th>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Ship size={15} color="#0284c7" /> 수출한 물품
                </span>
              </th>
              <td>{renderItemChips(myExported)}</td>
              <td>{renderItemChips(neighborExported)}</td>
            </tr>
            <tr>
              <th>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Plane size={15} color="#059669" /> 수입한 물품
                </span>
              </th>
              <td>{renderItemChips(myImported)}</td>
              <td>{renderItemChips(neighborImported)}</td>
            </tr>
            <tr>
              <th>무역 후 물품<br /><span style={{ fontWeight: 500, fontSize: '0.76rem', color: '#64748b' }}>(최종 보유)</span></th>
              <td style={{ background: '#FFFDF7' }}>{renderItemChips(myInventory)}</td>
              <td style={{ background: '#F8FAFF' }}>{renderItemChips(neighborInventory)}</td>
            </tr>
            <tr>
              <th>무역을 통해<br />얻은 변화</th>
              <td style={{ fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
                {getNewOrIncreasedText(initialMyInventory, myImported, myCountry.name)}
              </td>
              <td style={{ fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
                {getNewOrIncreasedText(initialNeighborInventory, neighborImported, neighborCountry.name)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 상호의존 관계 및 6학년 수준 결과 해석 */}
      <div className="pastel-card" style={{ background: '#FFFDF7', borderColor: '#FDE68A' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 16,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <CountryMascot countryId={myCountry.id} size={62} />
            <div style={{ fontWeight: 800, marginTop: 4 }}>{myCountry.name}</div>
          </div>

          <div style={{ textAlign: 'center', maxWidth: 320 }}>
            <div className="heart-circle">
              <HeartHandshake size={30} color="#EC4899" />
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#9D174D', marginTop: 6 }}>
              서로 다른 물품을 나누며 도움을 주고받는 사이!
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <CountryMascot countryId={neighborCountry.id} size={62} />
            <div style={{ fontWeight: 800, marginTop: 4 }}>{neighborCountry.name}</div>
          </div>
        </div>

        <div className="story-summary-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <BookOpenCheck size={20} color="#D97706" />
            <strong className="font-display" style={{ fontSize: '1.15rem' }}>
              무역 결과 살펴보기 (6학년 사회 핵심 분석)
            </strong>
          </div>
          <div style={{ display: 'grid', gap: 8, fontSize: '0.92rem', color: '#334155' }}>
            <div>
              <strong>1. 수출과 수입의 흐름:</strong> {myCountry.name}은 잘 만드는{' '}
              <strong>{ITEMS[myCountry.signatureItem].shortName}</strong>을 수출하고{' '}
              {neighborCountry.name}의 <strong>{ITEMS[neighborCountry.signatureItem].shortName}</strong>을
              수입했어요. 반대로 {neighborCountry.name}은{' '}
              <strong>{ITEMS[neighborCountry.signatureItem].shortName}</strong>을 수출하고{' '}
              <strong>{ITEMS[myCountry.signatureItem].shortName}</strong>을 수입했어요.
            </div>
            <div>
              <strong>2. 생활의 변화:</strong> 무역 전에는 없었거나 부족했던 물품을 서로 채우게 되어,
              두 나라 사람들 모두 더 다양한 먹거리와 생활용품을 이용할 수 있게 되었어요.
            </div>
            <div>
              <strong>3. 유리한 물품에 집중하는 이유:</strong> 각 나라가 자연환경과 기술에 알맞은
              물품을 생산해 교환하면, 스스로 모든 물품을 어렵게 만들 때보다 두 나라 모두에게 큰
              도움이 돼요.
            </div>
            <div>
              <strong>4. 국가 간 상호의존:</strong> 이제 두 나라는 서로 필요한 물품을 구하기 위해
              교류하고 도움을 주고받는 <strong>상호의존 관계</strong>가 되었어요.
            </div>
            <div
              style={{
                background: '#F8FAFC',
                padding: '8px 12px',
                borderRadius: 12,
                borderLeft: '4px solid #60A5FA',
                fontSize: '0.86rem',
                color: '#475569',
              }}
            >
              💡 <strong>생각해 볼 점:</strong> 무역이 항상 무조건 이익만 주는 것은 아니에요.
              상대 나라가 필요하지 않은 물품을 주려고 하거나 교환 조건이 맞지 않으면 무역이
              성사되지 않을 수도 있답니다.
            </div>
          </div>
        </div>
      </div>

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 무역 더 해보기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          STEP 5. 학습 퀴즈 풀러 가기! <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
