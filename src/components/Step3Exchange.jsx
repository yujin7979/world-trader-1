import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Handshake,
  RotateCcw,
  Sparkles,
  Ship,
  Plane,
} from 'lucide-react';
import { ITEMS, PROD_LEVELS } from '../data/gameData';
import { CountryFlag, CountryMascot } from './CountryArtwork';

function getGoodsLevel(goodsList, itemId) {
  return goodsList.find((g) => g.itemId === itemId)?.level || 0;
}

export default function Step3Exchange({
  myCountry,
  neighborCountry,
  pairGoods,
  myInventory,
  neighborInventory,
  exchangeHistory,
  onExecuteExchange,
  onResetExchanges,
  onPrev,
  onNext,
}) {
  const [giveItemId, setGiveItemId] = useState(myCountry.signatureItem);
  const [wantItemId, setWantItemId] = useState(neighborCountry.signatureItem);
  const [qty, setQty] = useState(1);
  const [feedback, setFeedback] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  const myItemIds = Object.keys(myInventory);
  const neighborItemIds = Object.keys(neighborInventory);

  const handlePropose = () => {
    const myCount = myInventory[giveItemId] || 0;
    const neighborCount = neighborInventory[wantItemId] || 0;

    if (myCount < qty) {
      setFeedback({
        ok: false,
        title: '보낼 물품이 부족해요!',
        message: `${myCountry.name}에 ${ITEMS[giveItemId].shortName}이 ${myCount}개 남았어요. 수량을 줄이거나 다른 물품을 골라 주세요.`,
      });
      return;
    }

    if (neighborCount < qty) {
      setFeedback({
        ok: false,
        title: '이웃나라의 물품이 부족해요!',
        message: `${neighborCountry.name}에 ${ITEMS[wantItemId].shortName}이 ${neighborCount}개 남았어요. 수량을 줄여서 다시 제안해 보세요!`,
      });
      return;
    }

    if (giveItemId === wantItemId) {
      setFeedback({
        ok: false,
        title: '똑같은 물품은 바꿀 필요가 없어요!',
        message: `${ITEMS[giveItemId].shortName}끼리 교환하면 서로 새로운 물품을 얻을 수 없어요. 각 나라가 더 잘 만드는 물품을 골라 볼까요?`,
      });
      return;
    }

    const myGiveLv = getGoodsLevel(pairGoods.myGoods, giveItemId);
    const neighborGiveLv = getGoodsLevel(pairGoods.neighborGoods, giveItemId);
    const neighborWantLv = getGoodsLevel(pairGoods.neighborGoods, wantItemId);
    const myWantLv = getGoodsLevel(pairGoods.myGoods, wantItemId);

    // 서로 상대 나라보다 더 잘 생산하는 물품을 교환할 때 성사
    const giveIsAdvantage = myGiveLv > neighborGiveLv;
    const wantIsAdvantage = neighborWantLv > myWantLv;

    if (!giveIsAdvantage) {
      setFeedback({
        ok: false,
        title: `${neighborCountry.name} 친구의 대답`,
        message: `"고맙지만 ${ITEMS[giveItemId].shortName}은 우리 나라도 잘 만들거나 이미 충분해요! ${myCountry.name}의 생산 능력이 높은 ${ITEMS[myCountry.signatureItem].name}을 수출해 주시면 좋겠어요."`,
      });
      return;
    }

    if (!wantIsAdvantage) {
      setFeedback({
        ok: false,
        title: '교환 조건을 다시 살펴볼까요?',
        message: `${ITEMS[wantItemId].shortName}은 ${myCountry.name}에서도 잘 만드는 물품이에요. ${neighborCountry.name}이 더 잘 만드는 ${ITEMS[neighborCountry.signatureItem].name}을 수입해 오는 것이 유리해요!`,
      });
      return;
    }

    onExecuteExchange(giveItemId, wantItemId, qty);
    setCelebrating(true);
    setFeedback({
      ok: true,
      title: '무역 성공! 🎉',
      message: `${myCountry.name}이 ${ITEMS[giveItemId].shortName} ${qty}개를 수출하고, ${neighborCountry.name}에서 ${ITEMS[wantItemId].shortName} ${qty}개를 수입했어요! 두 나라 모두 필요한 물품을 얻었네요!`,
    });
    setTimeout(() => setCelebrating(false), 2200);
  };

  const hasExchanged = exchangeHistory.length > 0;

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 3. 무역하기 (수출과 수입)</h2>
        <p>
          우리나라에서 잘 만든 물품을 <strong>수출(보내기 🚢)</strong>하고, 이웃나라의 물품을{' '}
          <strong>수입(받기 ✈️)</strong>해 보아요!
        </p>
      </div>

      {celebrating && (
        <div className="confetti-bar" aria-hidden="true">
          <span>🎉</span>
          <span>🚢</span>
          <span>✨</span>
          <span>✈️</span>
          <span>🎊</span>
          <span>🌟</span>
          <span>🎉</span>
        </div>
      )}

      <div className="grid-2" style={{ marginBottom: 18 }}>
        {/* 우리나라 */}
        <div
          className="pastel-card"
          style={{
            background: myCountry.theme.bg,
            borderColor: myCountry.theme.border,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <CountryMascot countryId={myCountry.id} size={50} />
            <div>
              <span className="pill-badge" style={{ background: '#fff' }}>
                <Ship size={13} style={{ marginRight: 4 }} /> 1. 수출할 물품 고르기
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <CountryFlag countryId={myCountry.id} size={26} />
                <strong className="font-display" style={{ fontSize: '1.2rem' }}>
                  {myCountry.name}
                </strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {myItemIds.map((id) => {
              const item = ITEMS[id];
              const count = myInventory[id] || 0;
              const lv = getGoodsLevel(pairGoods.myGoods, id);
              const lvInfo = lv ? PROD_LEVELS[lv] : null;
              const selected = giveItemId === id;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setGiveItemId(id)}
                  className={`select-item-btn ${selected ? 'selected' : ''}`}
                  style={{
                    borderColor: selected ? myCountry.theme.accent : '#e2e8f0',
                  }}
                >
                  <div className="good-emoji-box-sm" style={{ background: item.bg }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem' }}>{item.name}</span>
                      {lvInfo ? (
                        <span
                          className="pill-badge"
                          style={{
                            background: lvInfo.badgeBg,
                            color: lvInfo.badgeText,
                            fontSize: '0.7rem',
                            padding: '2px 7px',
                          }}
                        >
                          생산 {lvInfo.label}
                        </span>
                      ) : (
                        <span className="tag-new">수입한 물품</span>
                      )}
                    </div>
                    <div className="emoji-count-row" style={{ marginTop: 4 }}>
                      {Array.from({ length: count }).map((_, i) => (
                        <span key={i}>{item.emoji}</span>
                      ))}
                      <span className="count-label">{count}개 있음</span>
                    </div>
                  </div>
                  {selected && <span className="selected-pill">선택됨</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* 이웃나라 */}
        <div
          className="pastel-card"
          style={{
            background: neighborCountry.theme.bg,
            borderColor: neighborCountry.theme.border,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <CountryMascot countryId={neighborCountry.id} size={50} />
            <div>
              <span className="pill-badge" style={{ background: '#fff' }}>
                <Plane size={13} style={{ marginRight: 4 }} /> 2. 수입할 물품 고르기
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <CountryFlag countryId={neighborCountry.id} size={26} />
                <strong className="font-display" style={{ fontSize: '1.2rem' }}>
                  {neighborCountry.name}
                </strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {neighborItemIds.map((id) => {
              const item = ITEMS[id];
              const count = neighborInventory[id] || 0;
              const lv = getGoodsLevel(pairGoods.neighborGoods, id);
              const lvInfo = lv ? PROD_LEVELS[lv] : null;
              const selected = wantItemId === id;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setWantItemId(id)}
                  className={`select-item-btn ${selected ? 'selected' : ''}`}
                  style={{
                    borderColor: selected ? neighborCountry.theme.accent : '#e2e8f0',
                  }}
                >
                  <div className="good-emoji-box-sm" style={{ background: item.bg }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem' }}>{item.name}</span>
                      {lvInfo ? (
                        <span
                          className="pill-badge"
                          style={{
                            background: lvInfo.badgeBg,
                            color: lvInfo.badgeText,
                            fontSize: '0.7rem',
                            padding: '2px 7px',
                          }}
                        >
                          생산 {lvInfo.label}
                        </span>
                      ) : (
                        <span className="tag-new">수입한 물품</span>
                      )}
                    </div>
                    <div className="emoji-count-row" style={{ marginTop: 4 }}>
                      {Array.from({ length: count }).map((_, i) => (
                        <span key={i}>{item.emoji}</span>
                      ))}
                      <span className="count-label">{count}개 있음</span>
                    </div>
                  </div>
                  {selected && <span className="selected-pill">선택됨</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 교환 제안 컨트롤 바 */}
      <div className="pastel-card exchange-bar" style={{ marginBottom: 18 }}>
        <div className="exchange-preview">
          <div className="exchange-chip" style={{ background: ITEMS[giveItemId]?.bg }}>
            <span style={{ fontSize: '1.6rem' }}>{ITEMS[giveItemId]?.emoji}</span>
            <span>
              {ITEMS[giveItemId]?.shortName} {qty}개 수출 🚢
            </span>
          </div>

          <div className={`exchange-arrow ${celebrating ? 'bounce-swap' : ''}`}>⇄</div>

          <div className="exchange-chip" style={{ background: ITEMS[wantItemId]?.bg }}>
            <span style={{ fontSize: '1.6rem' }}>{ITEMS[wantItemId]?.emoji}</span>
            <span>
              {ITEMS[wantItemId]?.shortName} {qty}개 수입 ✈️
            </span>
          </div>
        </div>

        <div className="exchange-actions">
          <div className="qty-picker">
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#475569' }}>
              교환 수량:
            </span>
            {[1, 2].map((num) => (
              <button
                key={num}
                type="button"
                className={`qty-btn ${qty === num ? 'active' : ''}`}
                onClick={() => setQty(num)}
              >
                {num}개씩
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-big btn-success-pastel"
            onClick={handlePropose}
          >
            <Handshake size={20} /> 무역 제안하기!
          </button>
        </div>

        {feedback && (
          <div
            className={`feedback-bubble ${feedback.ok ? 'is-ok' : 'is-warn'}`}
            style={{ marginTop: 14 }}
          >
            <strong style={{ display: 'block', marginBottom: 4, fontSize: '1rem' }}>
              {feedback.title}
            </strong>
            <span>{feedback.message}</span>
          </div>
        )}
      </div>

      {hasExchanged && (
        <div className="pastel-card" style={{ background: '#F8FAFC', marginBottom: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Sparkles size={18} color="#F59E0B" /> 현재 두 나라가 가진 물품
            </h3>
            <button type="button" className="btn-soft btn-sm" onClick={onResetExchanges}>
              <RotateCcw size={14} /> 무역 되돌리기
            </button>
          </div>

          <div className="grid-2">
            <div className="mini-bag-box">
              <strong>{myCountry.name}</strong>
              <div className="bag-items-wrap">
                {Object.entries(myInventory).map(([id, cnt]) => (
                  <div key={id} className="bag-pill" style={{ background: ITEMS[id].bg }}>
                    <span>{ITEMS[id].emoji}</span>
                    <span>
                      {ITEMS[id].shortName} {cnt}개
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mini-bag-box">
              <strong>{neighborCountry.name}</strong>
              <div className="bag-items-wrap">
                {Object.entries(neighborInventory).map(([id, cnt]) => (
                  <div key={id} className="bag-pill" style={{ background: ITEMS[id].bg }}>
                    <span>{ITEMS[id].emoji}</span>
                    <span>
                      {ITEMS[id].shortName} {cnt}개
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 생산 능력 다시 보기
        </button>
        <button
          type="button"
          className="btn-big btn-primary-pastel"
          disabled={!hasExchanged}
          onClick={onNext}
        >
          {hasExchanged
            ? '두 나라 무역 결과 비교하기!'
            : '먼저 무역을 1번 이상 성사시켜 보세요!'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
