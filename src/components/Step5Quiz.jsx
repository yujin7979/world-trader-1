import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Trophy,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { ITEMS } from '../data/gameData';

export default function Step5Quiz({
  myCountry,
  neighborCountry,
  exchangeHistory,
  onPrev,
  onRestart,
}) {
  const mySig = ITEMS[myCountry.signatureItem];
  const neighborSig = ITEMS[neighborCountry.signatureItem];

  const questions = useMemo(
    () => [
      {
        id: 'q1',
        type: '그림 · 자연환경',
        prompt: `${myCountry.name}(${myCountry.envLabel})과 ${neighborCountry.name}(${neighborCountry.envLabel})이 잘 만드는 물품이 서로 다른 가장 큰 이유는 무엇일까요?`,
        visual: `${mySig.emoji} ${myCountry.name}  ↔  ${neighborSig.emoji} ${neighborCountry.name}`,
        options: [
          '나라마다 자연환경과 보유한 자원, 기술 수준이 다르기 때문이에요.',
          '모든 나라는 똑같은 물건만 만들기로 약속했기 때문이에요.',
          '이웃나라 사람들이 물건을 만드는 것을 싫어하기 때문이에요.',
        ],
        correctIndex: 0,
        hint: 'STEP 1~2에서 본 두 나라의 자연환경과 특징을 다시 떠올려 보세요!',
        explanation:
          '맞아요! 나라마다 날씨, 땅, 바다, 기술 같은 여건이 다르기 때문에 각 나라에 알맞고 잘 만들 수 있는 물품이 달라져요.',
      },
      {
        id: 'q2',
        type: '생산 능력 비교',
        prompt: `두 나라의 생산 능력을 비교했을 때, ${neighborCountry.name}이 생산하여 다른 나라에 수출하기 가장 유리한 물품은 무엇인가요?`,
        visual: `${neighborCountry.name}: ${neighborSig.emoji} ${neighborSig.shortName} (생산 능력 매우 높음)`,
        options: [
          `${neighborSig.emoji} ${neighborSig.name}`,
          `${mySig.emoji} ${mySig.name}`,
          '생산 능력이 가장 낮은 물품',
        ],
        correctIndex: 0,
        hint: `${neighborCountry.name}에서 별점이 4개(매우 높음)였던 물품이 무엇이었는지 생각해 보세요!`,
        explanation: `정답이에요! ${neighborCountry.name}은 ${neighborSig.name}의 생산 능력이 가장 높기 때문에, 이를 집중해서 만들어 수출하면 무역에 아주 유리해요.`,
      },
      {
        id: 'q3',
        type: '수출과 수입',
        prompt: `이번 무역에서 ${myCountry.name}이 ${mySig.shortName}을 🚢 배에 실어 ${neighborCountry.name}에 보내고, ${neighborSig.shortName}을 ✈️ 받아왔다면 다음 중 옳은 설명은 무엇일까요?`,
        visual: `${myCountry.name} ──(🚢 ${mySig.emoji})──▶ ${neighborCountry.name}`,
        options: [
          `${myCountry.name}은 ${mySig.shortName}을 수출하고, ${neighborSig.shortName}을 수입했어요.`,
          `${myCountry.name}은 ${mySig.shortName}을 수입하고, ${neighborSig.shortName}을 수출했어요.`,
          '두 나라 모두 수출만 하고 수입은 하지 않았어요.',
        ],
        correctIndex: 0,
        hint: '다른 나라로 물건을 ‘보내는 것’을 수출, 다른 나라에서 ‘받아오는 것’을 수입이라고 해요.',
        explanation: `정확해요! 우리나라(${myCountry.name})에서 다른 나라로 물건을 보내는 것이 ‘수출’, 다른 나라에서 받아오는 것이 ‘수입’이에요.`,
      },
      {
        id: 'q4',
        type: '무역 전후 비교',
        prompt: `${myCountry.name}이 ${neighborCountry.name}과 무역을 한 뒤 나타난 가장 알맞은 변화는 무엇인가요?`,
        visual: `무역 전 🧺 → 무역 후 🧺 + ${neighborSig.emoji}`,
        options: [
          `무역 전보다 ${neighborSig.shortName}이 늘어나 더 다양한 물품을 가지게 되었어요.`,
          '무역 전과 후의 물품 종류와 수량이 완전히 똑같아요.',
          '두 나라 모두 원래 가지고 있던 물품까지 모두 사라졌어요.',
        ],
        correctIndex: 0,
        hint: 'STEP 4의 무역 전·후 비교표에서 새로 추가되거나 늘어난 물품을 확인해 보세요!',
        explanation: `잘 찾았어요! 무역을 통해 ${myCountry.name}은 부족하거나 없던 ${neighborSig.shortName}을 얻어 생활에 필요한 물품이 더욱 다양해졌어요.`,
      },
      {
        id: 'q5',
        type: '상황 판단 · 상호의존',
        prompt: `만약 ${myCountry.name}과 ${neighborCountry.name} 사이의 무역이 갑자기 중단된다면 어떤 일이 일어날까요?`,
        visual: `${myCountry.name} ✕ ${neighborCountry.name} (교류 중단)`,
        options: [
          `${myCountry.name}은 ${neighborSig.shortName}을 구하기 어려워지고, ${neighborCountry.name}은 ${mySig.shortName}이 부족해져 서로 불편해질 거예요.`,
          '두 나라 모두 아무런 변화 없이 똑같이 편리하게 지낼 거예요.',
          '모든 나라가 서로 도움을 주고받지 않아도 물건이 저절로 생길 거예요.',
        ],
        correctIndex: 0,
        hint: '두 나라가 서로에게 어떤 물품을 보내고 받았는지 떠올려 보세요!',
        explanation:
          '맞아요! 두 나라는 무역을 통해 필요한 물품을 주고받으며 서로 의존하는 관계이기 때문에, 교류가 끊기면 양쪽 모두 불편함을 겪게 돼요.',
      },
      {
        id: 'q6',
        type: '무역의 조건',
        prompt: '나라끼리 무역을 할 때 두 나라 모두에게 도움이 되려면 어떻게 해야 할까요?',
        visual: `🤝 ${myCountry.name} ↔ ${neighborCountry.name}`,
        options: [
          '각 나라가 잘 만들 수 있는 물품을 생산해 서로 필요한 조건에 맞게 교환해요.',
          '상대 나라가 이미 많이 가지고 있는 물품만 억지로 보내요.',
          '서로 어떤 물품이 필요한지 살피지 않고 아무 물건이나 바꿔요.',
        ],
        correctIndex: 0,
        hint: 'STEP 3에서 이웃나라가 교환을 거절했던 때와 기쁘게 받아들였던 때의 차이를 떠올려 보세요!',
        explanation:
          '훌륭해요! 각 나라가 생산하기 유리한 물품을 만들어 서로 필요로 하는 조건에 맞게 교환할 때, 두 나라 모두에게 이익이 되는 좋은 무역이 이루어져요.',
      },
    ],
    [myCountry, neighborCountry, mySig, neighborSig]
  );

  // 각 문제별 선택 상태 저장: { [qId]: { selected: number, solved: boolean } }
  const [quizState, setQuizState] = useState({});
  const [firstTryWrongIds, setFirstTryWrongIds] = useState([]);
  const [reflection, setReflection] = useState('');

  const handleChoose = (q, optIdx) => {
    const prev = quizState[q.id];
    if (prev?.solved) return;

    const isRight = optIdx === q.correctIndex;
    setQuizState((curr) => ({
      ...curr,
      [q.id]: { selected: optIdx, solved: isRight },
    }));

    if (!isRight && !firstTryWrongIds.includes(q.id)) {
      setFirstTryWrongIds((curr) => [...curr, q.id]);
    }
  };

  const solvedCount = questions.filter((q) => quizState[q.id]?.solved).length;
  const allSolved = solvedCount === questions.length;
  const firstTryCorrectCount = questions.length - firstTryWrongIds.length;
  const wrongQuestions = questions.filter((item) => firstTryWrongIds.includes(item.id));

  const keyConcepts = [
    {
      title: '1. 자연환경과 자원의 차이',
      desc: '나라마다 기후, 땅, 바다, 기술 수준이 달라 잘 만들 수 있는 물품이 달라요.',
    },
    {
      title: '2. 수출과 수입',
      desc: '우리나라 물품을 다른 나라로 보내는 것을 수출, 다른 나라 물품을 받아오는 것을 수입이라고 해요.',
    },
    {
      title: '3. 무역이 필요한 이유',
      desc: '구하기 어려운 물품을 얻거나, 각자 더 잘 만드는 물품을 교환해 서로 이익을 얻기 위해 무역을 해요.',
    },
    {
      title: '4. 국가 간 상호의존',
      desc: '나라들은 무역을 통해 필요한 물품을 주고받으며 서로 영향을 주고받고 돕는 관계가 돼요.',
    },
  ];

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 5. 학습 퀴즈 및 개념 정리</h2>
        <p>
          한 페이지에 있는 6개의 퀴즈를 모두 풀고, 오늘 배운 내용을 정리해 보아요!
        </p>
      </div>

      {/* 전체 퀴즈 진행률 바 */}
      <div className="pastel-card" style={{ marginBottom: 18, padding: '14px 18px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <strong style={{ fontSize: '0.96rem', color: '#1e293b' }}>
            📝 퀴즈 해결 진행률: {solvedCount} / {questions.length} 완료
          </strong>
          {allSolved && (
            <span className="pill-badge" style={{ background: '#D1FAE5', color: '#065F46' }}>
              🎉 모든 문제를 해결했어요! 아래에서 학습 정리를 확인하세요!
            </span>
          )}
        </div>
        <div className="prod-bar-track">
          <div
            className="prod-bar-fill"
            style={{
              width: `${(solvedCount / questions.length) * 100}%`,
              background: 'linear-gradient(90deg, #60a5fa, #10b981)',
            }}
          />
        </div>
      </div>

      {/* 여러 퀴즈를 한 페이지에 2열/카드 형태로 모두 표시 */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        {questions.map((q, qIdx) => {
          const st = quizState[q.id];
          const selected = st?.selected ?? null;
          const isSolved = st?.solved ?? false;

          return (
            <div
              key={q.id}
              className="pastel-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderColor: isSolved ? '#6EE7B7' : '#e2e8f0',
                background: isSolved ? '#FAFFFD' : '#ffffff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span className="pill-badge">{q.type}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#64748b' }}>
                  Q{qIdx + 1}
                </span>
              </div>

              <div
                style={{
                  background: '#F8FAFC',
                  border: '1.5px dashed #CBD5E1',
                  borderRadius: 12,
                  padding: '8px 10px',
                  textAlign: 'center',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  marginBottom: 10,
                }}
              >
                {q.visual}
              </div>

              <h3
                className="font-display"
                style={{ margin: '0 0 12px', fontSize: '1.08rem', lineHeight: 1.45 }}
              >
                {qIdx + 1}. {q.prompt}
              </h3>

              <div style={{ display: 'grid', gap: 8 }}>
                {q.options.map((opt, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isRight = isSelected && optIdx === q.correctIndex;
                  const isWrong = isSelected && optIdx !== q.correctIndex;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleChoose(q, optIdx)}
                      className={`quiz-option-btn ${isRight ? 'is-right' : ''} ${
                        isWrong ? 'is-wrong' : ''
                      }`}
                      style={{ padding: '10px 12px', fontSize: '0.88rem' }}
                    >
                      <span className="quiz-num">{optIdx + 1}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                      {isRight && <CheckCircle2 size={18} color="#059669" />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div
                  className={`feedback-bubble ${isSolved ? 'is-ok' : 'is-warn'}`}
                  style={{ marginTop: 12, padding: '10px 12px', fontSize: '0.86rem' }}
                >
                  {isSolved ? (
                    <>
                      <strong style={{ display: 'block', marginBottom: 2 }}>
                        🎉 정답이에요!
                      </strong>
                      <span>{q.explanation}</span>
                    </>
                  ) : (
                    <>
                      <strong
                        style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}
                      >
                        <HelpCircle size={15} /> 다시 골라 보세요!
                      </strong>
                      <span>💡 힌트: {q.hint}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 모든 퀴즈를 풀면 최종 학습 정리 표시 */}
      {allSolved && (
        <div className="fade-pop" style={{ display: 'grid', gap: 18 }}>
          <div
            className="pastel-card"
            style={{
              textAlign: 'center',
              background: 'linear-gradient(135deg, #FFFBEB 0%, #ECFDF5 100%)',
              borderColor: '#6EE7B7',
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: 4 }}>🏆</div>
            <h3 className="font-display" style={{ margin: '0 0 6px', fontSize: '1.45rem' }}>
              모든 퀴즈 완료! 참 잘했어요!
            </h3>
            <p style={{ margin: '0 0 12px', fontSize: '1rem', fontWeight: 700, color: '#065F46' }}>
              총 {questions.length}문제 중{' '}
              <span style={{ fontSize: '1.22rem', color: '#059669' }}>
                {firstTryCorrectCount}문제
              </span>
              를 한 번에 맞혔어요!
            </p>
            <div className="bag-items-wrap" style={{ justifyContent: 'center' }}>
              <span className="bag-pill" style={{ background: '#ffffff' }}>
                <Trophy size={15} color="#F59E0B" /> 오늘의 무역: {myCountry.name}({mySig.emoji}{' '}
                {mySig.shortName}) ↔ {neighborCountry.name}({neighborSig.emoji}{' '}
                {neighborSig.shortName}) · 총 {exchangeHistory.length}회 성사
              </span>
            </div>
          </div>

          {wrongQuestions.length > 0 && (
            <div className="pastel-card" style={{ background: '#FFF7ED', borderColor: '#FDBA74' }}>
              <h3 className="font-display" style={{ margin: '0 0 10px', fontSize: '1.18rem' }}>
                📌 틀렸던 문제 다시 보기
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {wrongQuestions.map((wq) => (
                  <div key={wq.id} className="mini-bag-box">
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>{wq.prompt}</div>
                    <div style={{ fontSize: '0.86rem', color: '#065F46', fontWeight: 700 }}>
                      ✅ 정답: {wq.options[wq.correctIndex]}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#475569', marginTop: 2 }}>
                      {wq.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pastel-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <BookOpen size={20} color="#3B82F6" />
              <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                오늘 배운 6학년 사회 핵심 정리
              </h3>
            </div>
            <div className="grid-2">
              {keyConcepts.map((kc) => (
                <div
                  key={kc.title}
                  style={{
                    background: '#F8FAFC',
                    borderRadius: 16,
                    padding: 14,
                    border: '1.5px solid #E2E8F0',
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: 4, color: '#1E40AF' }}>
                    {kc.title}
                  </strong>
                  <span style={{ fontSize: '0.88rem', color: '#334155' }}>{kc.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pastel-card" style={{ background: '#F5F3FF', borderColor: '#DDD6FE' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Lightbulb size={20} color="#7C3AED" />
              <h3 className="font-display" style={{ margin: 0, fontSize: '1.18rem' }}>
                더 생각해 볼 질문
              </h3>
            </div>
            <p style={{ margin: '0 0 10px', fontWeight: 700, color: '#4C1D95' }}>
              “만약 {myCountry.name}이 더 이상 {neighborCountry.name}에서 {neighborSig.shortName}을
              수입할 수 없다면 어떤 변화가 생길까요?”
            </p>
            <textarea
              className="reflection-input"
              rows={3}
              placeholder="내 생각을 자유롭게 적어 보고, 친구들과 이야기해 보세요!"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 무역 결과 다시 보기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onRestart}>
          <RotateCcw size={19} /> 새로운 나라로 처음부터 다시하기!
        </button>
      </div>
    </div>
  );
}
