import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COUNTRIES, ITEMS } from '../data/gameData';
import { CountryFlag, CountryMascot, CountryLandscape } from './CountryArtwork';

function CountryPickGrid({ title, badge, selectedId, disabledId, onSelect }) {
  return (
    <div className="pastel-card">
      <div className="section-title-row">
        <span className="pill-badge">{badge}</span>
        <h3 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
          {title}
        </h3>
      </div>

      <div className="country-grid">
        {COUNTRIES.map((c) => {
          const isSelected = c.id === selectedId;
          const isDisabled = c.id === disabledId;
          const sigItem = ITEMS[c.signatureItem];

          return (
            <button
              key={c.id}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(c.id)}
              className={`country-pick-card ${isSelected ? 'is-selected' : ''}`}
              style={{
                background: isSelected ? c.theme.bg : '#ffffff',
                borderColor: isSelected ? c.theme.accent : '#e2e8f0',
              }}
            >
              {isSelected && (
                <span
                  className="selected-check"
                  style={{ background: c.theme.accent }}
                >
                  <Check size={14} color="#fff" strokeWidth={3} />
                </span>
              )}

              <CountryLandscape countryId={c.id} />

              <div className="country-card-head">
                <CountryMascot countryId={c.id} size={56} />
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CountryFlag countryId={c.id} size={28} />
                    <strong className="font-display" style={{ fontSize: '1.18rem' }}>
                      {c.name}
                    </strong>
                  </div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      color: '#475569',
                      marginTop: 4,
                      lineHeight: 1.4,
                    }}
                  >
                    {c.tagline}
                  </div>
                </div>
              </div>

              <div className="country-item-tag" style={{ background: sigItem.bg }}>
                <span>{sigItem.emoji}</span>
                <span>대표 물건: {sigItem.shortName}</span>
              </div>

              {isDisabled && (
                <div className="disabled-overlay-tag">이미 선택된 나라예요</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Step1SelectCountries({
  myCountryId,
  neighborCountryId,
  onSelectMyCountry,
  onSelectNeighborCountry,
  onSelectPair,
  onNext,
}) {
  return (
    <div className="fade-pop">
      <div
        className="step-intro"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div>
          <h2 className="font-display">STEP 1. 나라 선택하기</h2>
          <p>우리나라와 물건을 바꿀 이웃나라를 하나씩 골라 보세요!</p>
        </div>
        <button
          type="button"
          className="btn-soft btn-sm"
          onClick={() => onSelectPair('ga', 'na')}
        >
          📖 교과서 속 ‘가 나라 vs 나 나라’로 해보기
        </button>
      </div>

      <div className="grid-2">
        <CountryPickGrid
          badge="내 나라"
          title="우리나라는 어디로 할까요?"
          selectedId={myCountryId}
          disabledId={neighborCountryId}
          onSelect={onSelectMyCountry}
        />

        <CountryPickGrid
          badge="친구 나라"
          title="어떤 이웃나라를 만날까요?"
          selectedId={neighborCountryId}
          disabledId={myCountryId}
          onSelect={onSelectNeighborCountry}
        />
      </div>

      <div className="step-footer-center">
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          다음: 우리나라 물건 구경하기 <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
