import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CircleDot, Star } from 'lucide-react';
import { ITEMS, PROD_LEVELS } from '../data/gameData';
import { CountryFlag, CountryMascot, CountryLandscape } from './CountryArtwork';

function GoodsShowcaseCard({ country, goodsList, roleLabel, commonIds }) {
  return (
    <div
      className="pastel-card"
      style={{
        background: country.theme.bg,
        borderColor: country.theme.border,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <CountryMascot countryId={country.id} size={62} />
        <div>
          <span
            className="pill-badge"
            style={{
              background: '#ffffff',
              color: country.theme.text,
              border: `1.5px solid ${country.theme.border}`,
            }}
          >
            {roleLabel} · {country.envLabel}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <CountryFlag countryId={country.id} size={32} />
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
              {country.name}
            </h3>
          </div>
        </div>
      </div>

      <CountryLandscape countryId={country.id} />

      <p
        style={{
          margin: '10px 0 14px',
          fontSize: '0.92rem',
          color: '#334155',
          fontWeight: 600,
        }}
      >
        {country.tagline}
      </p>

      <div style={{ display: 'grid', gap: 12 }}>
        {goodsList.map(({ itemId, level, count, reason }) => {
          const item = ITEMS[itemId];
          const lv = PROD_LEVELS[level];
          const isCommon = commonIds.includes(itemId);

          return (
            <div
              key={itemId}
              className="good-picture-card"
              style={{
                background: '#ffffff',
                borderColor: item.border,
                alignItems: 'flex-start',
              }}
            >
              <div className="good-emoji-box" style={{ background: item.bg }}>
                <span>{item.emoji}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '1.05rem' }}>{item.name}</strong>
                    {isCommon && <span className="tag-common">공통 생산 물품</span>}
                  </div>
                  <span
                    className="pill-badge"
                    style={{ background: lv.badgeBg, color: lv.badgeText }}
                  >
                    생산 능력 {lv.label}
                  </span>
                </div>

                {/* 시각적 생산 능력 막대 + 별점 */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginTop: 8,
                    marginBottom: 6,
                  }}
                >
                  <div className="prod-bar-track">
                    <div
                      className="prod-bar-fill"
                      style={{ width: `${lv.percent}%`, background: lv.color }}
                    />
                  </div>
                  <div
                    style={{ display: 'flex', gap: 2, flexShrink: 0 }}
                    aria-label={`별 ${lv.stars}개`}
                  >
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < lv.stars ? '#F59E0B' : '#E2E8F0'}
                        color={i < lv.stars ? '#F59E0B' : '#CBD5E1'}
                      />
                    ))}
                  </div>
                </div>

                <p style={{ margin: '0 0 6px', fontSize: '0.82rem', color: '#475569' }}>
                  {reason}
                </p>

                <div className="emoji-count-row">
                  {Array.from({ length: count }).map((_, idx) => (
                    <span key={idx}>{item.emoji}</span>
                  ))}
                  <span className="count-label">보유 {count}개</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Step2ExploreGoods({
  myCountry,
  neighborCountry,
  pairGoods,
  onPrev,
  onNext,
}) {
  const [pickMy, setPickMy] = useState(null);
  const [pickNeighbor, setPickNeighbor] = useState(null);

  const myIds = pairGoods.myGoods.map((g) => g.itemId);
  const neighborIds = pairGoods.neighborGoods.map((g) => g.itemId);
  const commonIds = myIds.filter((id) => neighborIds.includes(id));

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 2. 나라별 생산 능력 비교하기</h2>
        <p>
          두 나라가 각각 생산할 수 있는 물품과 생산 능력의 차이를 막대와 별점으로 비교해 보세요!
        </p>
      </div>

      {commonIds.length > 0 && (
        <div
          className="pastel-card"
          style={{
            marginBottom: 16,
            padding: '12px 16px',
            background: '#F8FAFC',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
            fontSize: '0.9rem',
          }}
        >
          <strong>🔍 공통으로 생산하는 물품:</strong>
          {commonIds.map((id) => (
            <span
              key={id}
              className="bag-pill"
              style={{ background: ITEMS[id].bg, border: `1px solid ${ITEMS[id].border}` }}
            >
              {ITEMS[id].emoji} {ITEMS[id].shortName}
            </span>
          ))}
          <span style={{ color: '#64748b' }}>
            — 같은 물품이라도 나라마다 생산 능력에 차이가 있어요!
          </span>
        </div>
      )}

      <div className="grid-2" style={{ marginBottom: 18 }}>
        <GoodsShowcaseCard
          country={myCountry}
          goodsList={pairGoods.myGoods}
          roleLabel="우리나라"
          commonIds={commonIds}
        />
        <GoodsShowcaseCard
          country={neighborCountry}
          goodsList={pairGoods.neighborGoods}
          roleLabel="이웃나라"
          commonIds={commonIds}
        />
      </div>

      {/* 교과서 활동: 수출하기 가장 유리한 물건 고르기 */}
      <div className="pastel-card" style={{ background: '#FFFDF7', borderColor: '#FDE68A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <CircleDot size={20} color="#F59E0B" />
          <h3 className="font-display" style={{ margin: 0, fontSize: '1.18rem' }}>
            비교 판단하기: 각 나라가 생산하여 수출하기 가장 유리한 물품은 무엇일까요?
          </h3>
        </div>
        <div className="grid-2">
          <div className="mini-bag-box">
            <strong>{myCountry.name}에서 생산 능력이 가장 높은 물품은?</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {pairGoods.myGoods.map(({ itemId }) => {
                const item = ITEMS[itemId];
                const isPicked = pickMy === itemId;
                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => setPickMy(itemId)}
                    className={`qty-btn ${isPicked ? 'active' : ''}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.shortName}</span>
                    {isPicked && <span>⭕</span>}
                  </button>
                );
              })}
            </div>
            {pickMy && (
              <div
                style={{
                  marginTop: 8,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: pickMy === myCountry.signatureItem ? '#059669' : '#d97706',
                }}
              >
                {pickMy === myCountry.signatureItem
                  ? `⭕ 맞아요! ${myCountry.name}은 ${ITEMS[myCountry.signatureItem].shortName} 생산 능력이 ‘매우 높음’이라 수출하기 가장 유리해요.`
                  : `🤔 생산 능력 막대와 별점을 다시 보고 가장 높은 물품을 골라 볼까요?`}
              </div>
            )}
          </div>

          <div className="mini-bag-box">
            <strong>{neighborCountry.name}에서 생산 능력이 가장 높은 물품은?</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {pairGoods.neighborGoods.map(({ itemId }) => {
                const item = ITEMS[itemId];
                const isPicked = pickNeighbor === itemId;
                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => setPickNeighbor(itemId)}
                    className={`qty-btn ${isPicked ? 'active' : ''}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.shortName}</span>
                    {isPicked && <span>⭕</span>}
                  </button>
                );
              })}
            </div>
            {pickNeighbor && (
              <div
                style={{
                  marginTop: 8,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color:
                    pickNeighbor === neighborCountry.signatureItem ? '#059669' : '#d97706',
                }}
              >
                {pickNeighbor === neighborCountry.signatureItem
                  ? `⭕ 정확해요! ${neighborCountry.name}은 ${ITEMS[neighborCountry.signatureItem].shortName} 생산 능력이 ‘매우 높음’이라 수출하기 가장 유리해요.`
                  : `🤔 생산 능력 막대와 별점을 다시 보고 가장 높은 물품을 골라 볼까요?`}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 나라 다시 고르기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          이제 무역하러 가기! <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
